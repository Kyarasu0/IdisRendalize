import React from 'react';
import styles from './Agenda.module.css';
import { List } from "lucide-react";
import { CyberFormCard } from "../../2-Molecules/CyberFormCard/CyberFormCard";
import { PageTitle } from "../../1-Atoms/UI/PageTitle/PageTitle";

export function Agenda() {
    const agendaItems = [
        { title: "Introduction", desc: "Idisclosureの概要や工夫点について" },
        { title: "Rules", desc: "Idisclosureのゲームルールの説明" },
        { title: "Background", desc: "Idisclosureの背景やチーム詳細など" },
        { title: "History", desc: "Idisclosureの歴史と内部構造について" },
    ];

    return (
        <div className={styles.container}>
            <CyberFormCard className={styles.agendaCard}>
                <PageTitle 
                    Icon={List} 
                    mainTitle={"AGENDA"} 
                    subTitle={"Understanding the core of Idisclosure"}
                />
                
                <div className={styles.content}>
                    {agendaItems.map((item, index) => (
                        <div key={index} className={styles.agendaItem}>
                            <span className={styles.title}>{item.title}</span>
                            <span className={styles.desc}>{item.desc}</span>
                        </div>
                    ))}
                </div>
            </CyberFormCard>
        </div>
    );
}