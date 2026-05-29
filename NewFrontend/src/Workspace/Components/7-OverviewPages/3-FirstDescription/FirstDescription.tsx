import styles from "./FirstDescription.module.css";
import { SlantedFrame } from "../../1-Atoms/UI/SlantedFrame/SlantedFrame";
import { CyberFormCard } from "../../2-Molecules/CyberFormCard/CyberFormCard";
import { useAppearance } from "../../../../Core/Contexts/AppearanceContext";

export const FirstDescription = ({ score = 0 }: { score?: number }) => {
    const appearance = useAppearance();

    return (
        <div className={styles.container}>
            {/* 1. Introductionセクションタイトル */}
            <SlantedFrame
                color="var(--cyan)"
                backgroundColor="var(--cyan_opWeak)"
                className={styles.introductionTitle}
            >
                <span className={styles.title}>INTRODUCTION</span>
            </SlantedFrame>

            {/* 2. 本文エリア */}
            <div className={styles.content}>
                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>名前の由来</h3>
                    <p className={styles.agendaItemDesc}>
                        ID + Disclosure (明らかにする)
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>概要</h3>
                    <p className={styles.agendaItemDesc}>
                        最初に設定した<span className={styles.marker}>自身のSecretIDを漏洩させない</span>ようにセキュリティを意識しながら、
                        <span className={styles.marker}>相手のSecretIDを盗む</span>ために様々なツールを駆使して
                        サイバー攻撃を仕掛ける<span className={styles.marker}>心理戦ハッキングゲーム</span>。
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>勝利条件</h3>
                    <p className={styles.agendaItemDesc}>
                        1. 推測したり、様々なツールを駆使したりして、<span className={styles.marker}>相手の秘密のID(Secret ID)</span>を言い当てる(Crackする)
                    </p>
                    <p className={styles.agendaItemDesc}>
                        2. 相手が操作しているPCを<span className={styles.marker}>バッテリー(Battery)切れ</span>にし、操作不能にさせる。
                    </p>
                    <p className={styles.agendaItemDesc}>
                        3. 時間切れになった時点で<span className={styles.marker}>ゲーム内通貨(Score)</span>をより多く持っている。
                    </p>
                </div>
            </div>
        </div>
    );
}