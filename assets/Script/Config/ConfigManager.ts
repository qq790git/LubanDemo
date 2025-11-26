import ByteBuf from './luban/ByteBuf';
import * as cfg from './schema/schema';
import * as binCfg from './BinSchema/schema';
import { Asset, BufferAsset, JsonAsset, resources } from 'cc';
export class ConfigManager {
    public static tables: cfg.Tables = null;
    public static tables_bin: binCfg.Tables = null;
    private static dataMap = new Map<string, any>();
    public static jsonFileNames: string[] = [];

    public static async loadDir<T extends Asset>(path: string): Promise<T[]> {
        return new Promise((resolve, reject) => {
            resources.loadDir<T>(path, (err, res) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(res);
                }
            });
        });
    }

    public static async loadAllJsonConfig() {
        try {
            let datas = await this.loadDir<JsonAsset>('configJson');
            datas.forEach((data) => {
                ConfigManager.dataMap.set(data.name, data.json);
            });
            ConfigManager.tables = new cfg.Tables((file_name: string) => ConfigManager.dataMap.get(file_name));
        } catch (error) {
            throw error;
        }
    }

    public static async loadAllBinConfig() {
        try {
            let datas = await this.loadDir<BufferAsset>('configBin');
            datas.forEach((data) => {
                ConfigManager.dataMap.set(data.name, new Uint8Array(data.buffer().slice(0, data.buffer().byteLength)));
            });
            ConfigManager.tables_bin = new binCfg.Tables((file_name: string) => new ByteBuf(ConfigManager.dataMap.get(file_name)));
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
}
