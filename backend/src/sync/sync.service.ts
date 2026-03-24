import { Injectable, Logger } from '@nestjs/common';
import { AccessLogsService } from '../access-logs/access-logs.service';
import { ZktecoService } from '../zkteco/zkteco.service';

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);

  constructor(
    private readonly zkteco: ZktecoService,
    private readonly accessLogs: AccessLogsService,
  ) {}

  /**
   * Pulls raw attendance from the terminal and persists new rows (idempotent).
   * No lanza: devuelve { ok, error? } para que el admin no reciba 500 genérico si el terminal está apagado.
   */
  async syncAttendanceFromDevice(): Promise<{
    ok: boolean;
    deviceRows: number;
    inserted: number;
    error?: string;
  }> {
    try {
      const rows = await this.zkteco.getAttendanceLogs();
      const summary = await this.accessLogs.ingestFromDevice(rows);
      this.logger.log(
        `Attendance sync: device rows=${rows.length}, inserted=${summary.inserted}`,
      );
      return {
        ok: true,
        deviceRows: rows.length,
        inserted: summary.inserted,
      };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.logger.error(`Attendance sync failed: ${msg}`);
      return {
        ok: false,
        deviceRows: 0,
        inserted: 0,
        error:
          'No se pudo leer el terminal ZKTeco (¿apagado, IP incorrecta o red?). ' +
          `Detalle: ${msg}. Con ZKTECO_MOCK=true en backend/.env se omite el hardware en desarrollo.`,
      };
    }
  }
}
