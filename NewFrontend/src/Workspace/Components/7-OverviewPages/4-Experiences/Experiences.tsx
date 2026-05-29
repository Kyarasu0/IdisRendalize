import styles from "./Experiences.module.css";
import { CyberFormCard } from "../../2-Molecules/CyberFormCard/CyberFormCard";
import { PageTitle } from "../../1-Atoms/UI/PageTitle/PageTitle";
import { CyberList } from "../../2-Molecules/CyberList/CyberList";
import { BookMarked } from "lucide-react";

export function Experiences() {
    const attackItems = [
        { id: "pw", label: "Password Cracking", valid: true },
        { id: "wifi", label: "WiFi Sniffing", valid: true },
        { id: "dos", label: "DoS Attacks", valid: true },
        { id: "phish", label: "Phishing Attacks", valid: true },
        { id: "virus", label: "Infect With Malware", valid: true },
    ];

    return (
        <div className={styles.container}>
            <CyberFormCard className={styles.agendaCard}>
                
                {/* PageTitleを使用したヘッダー */}
                <div className={styles.header}>
                    <PageTitle 
                        Icon={BookMarked} 
                        mainTitle={"EXPERIENCES"} 
                        subTitle={"You can experience these cyberattacks."}
                    />
                </div>

                <div className={styles.content}>
                    <p className={styles.desc}>
                        Idisclosureで主に体験できるハッキング手法は以下のとおりです。
                        ゲームプレイを通してシミュレートし、
                        相手の心理を突く戦略的な攻撃を行うことが可能です。
                    </p>

                    <CyberList 
                        items={attackItems} 
                        className={styles.cyberList}
                    />
                </div>
            </CyberFormCard>
        </div>
    );
}