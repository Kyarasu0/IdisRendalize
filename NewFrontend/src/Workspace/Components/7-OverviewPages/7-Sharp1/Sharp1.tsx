import styles from "./Sharp1.module.css";
import { SlantedFrame } from "../../1-Atoms/UI/SlantedFrame/SlantedFrame";

export const Sharp1 = () => {
    return (
        <div className={styles.container}>
            {/* 1. Introductionセクションタイトル */}
            <SlantedFrame
                color="var(--cyan)"
                backgroundColor="var(--cyan_opWeak)"
                className={styles.introductionTitle}
            >
                <span className={styles.title}>History - Idisclosure#1</span>
            </SlantedFrame>

            {/* 2. 本文エリア */}
            <div className={styles.content}>
                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>状況詳細</h3>
                    <p className={styles.agendaItemDesc}>
                        ハッカソン詳細: 2/9(日)～2/24(月) KC3Hackathon2025<br />
                        チームメンバー: Kyarasu, Maomao, Minto, SabanoMisoni, Toaru<br />
                        実績: DMM.com賞受賞、2025年度RiST新入生歓迎会で使用<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>役割</h3>
                    <p className={styles.agendaItemDesc}>
                        Kyarasu: ゲームルール企画、ゲームロジック設計、その他プログラムの作成、デザイン考案と実装、BGM制作、ルールブック作成<br />
                        Maomao: ゲームルール企画、SNSServerプログラムの作成、BGM制作<br />
                        Minto: WebStoreプログラムの作成<br />
                        SabanoMisoni: Firewallプログラムの作成<br />
                        Toaru: TimeManagerプログラムの作成<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>工夫点</h3>
                    <p className={styles.agendaItemDesc}>
                        当時のハッカソンのテーマ「関西」に沿うために、「<span className={styles.marker}>Virus Osaka no Obatyann</span>」を実装した。<br />
                        また、サイバー × 和風を意識したデザインも実装した。<br />
                        その他にもルールブックの作成やその印刷、BGMなどブースでの体験を楽しんでもらう工夫を行った。<br />
                    </p>
                </div>
            </div>
        </div>
    );
}