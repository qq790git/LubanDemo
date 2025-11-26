import { _decorator, Component, Node } from 'cc';
import { ConfigManager } from './Config/ConfigManager';
const { ccclass, property } = _decorator;

@ccclass('Test')
export class Test extends Component {
    start() {
        this.testConfig();
    }

    async testConfig() {
        // 使用json方式加载
        // await ConfigManager.loadAllJsonConfig();
        // console.log(ConfigManager.tables.TbReward.get(1001));

        // 使用bin方式加载
        await ConfigManager.loadAllBinConfig();
        console.log(ConfigManager.tables_bin.TbReward.get(1001));
    }

    update(deltaTime: number) {}
}
