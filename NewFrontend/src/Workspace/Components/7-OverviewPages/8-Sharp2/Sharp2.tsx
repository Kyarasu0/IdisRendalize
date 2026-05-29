import styles from "./Sharp2.module.css";
import { SlantedFrame } from "../../1-Atoms/UI/SlantedFrame/SlantedFrame";

export const Sharp2 = () => {
    return (
        <div className={styles.container}>
            {/* 1. Introductionセクションタイトル */}
            <SlantedFrame
                color="var(--cyan)"
                backgroundColor="var(--cyan_opWeak)"
                className={styles.introductionTitle}
            >
                <span className={styles.title}>History - Idisclosure#2</span>
            </SlantedFrame>

            {/* 2. 本文エリア */}
            <div className={styles.content}>
                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>状況詳細</h3>
                    <p className={styles.agendaItemDesc}>
                        ハッカソン詳細: - 9/9(火)～9/21(日) Progate 58ハッカソン<br />
                        チームメンバー: Kyarasu, Maomao, SabanoMisoni, Toaru<br />
                        進捗状況: 未完成<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>役割</h3>
                    <p className={styles.agendaItemDesc}>
                        Kyarasu: ファイル設計の改善とDFDの作成、デザイン考案、その他プログラムの作成<br />
                        Maomao: デザイン実装<br />
                        SabanoMisoni: Firewallプログラムの作成<br />
                        Toaru: SNSServer、アプリケーションプログラムの作成<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>工夫点</h3>
                    <p className={styles.agendaItemDesc}>
                        <span className={styles.marker}>プロダクトの品質</span>を向上するために、チートシート作成による
                        <span className={styles.marker}>人間ベース、AIサポート</span>な開発を行った。<br />
                        また、
                        <span className={styles.marker}>チーム連携の品質向上</span>のために、Linearを使用し、<br />
                        各チームメンバーへの
                        <span className={styles.marker}>仕事割り振り</span>と
                        <span className={styles.marker}>進捗管理</span>も行った。<br />
                    </p>
                </div>
            </div>
        </div>
    );
}