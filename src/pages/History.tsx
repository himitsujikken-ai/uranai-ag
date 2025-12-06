import React from 'react';
import { motion } from 'framer-motion';

export const History: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-12 pb-20">
            <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-serif text-primary mb-8 border-b border-primary/30 pb-4"
            >
                歴史と神話
                <span className="block text-sm font-sans text-gray-400 mt-2 tracking-normal">History & Mythology</span>
            </motion.h1>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <h2 className="text-2xl font-serif text-accent">易経の起源</h2>
                    <p className="text-sm leading-loose text-gray-300">
                        伝説によれば、古代中国の聖王・伏羲（ふっき）が、黄河から現れた龍馬の背中の図（河図）を見て「八卦」を画したとされています。
                        その後、周の文王がこれを64卦に重ね、今の形になったと言われています。<br />
                        易は単なる占いではなく、「変化の書（Book of Changes）」として、宇宙の法則や帝王学の教科書として読み継がれてきました。
                    </p>
                </div>
                <div className="space-y-6">
                    <h2 className="text-2xl font-serif text-primary">神代十七代</h2>
                    <p className="text-sm leading-loose text-gray-300">
                        日本神話（古事記）において、天地開闢の時に現れた「別天津神（ことあまつかみ）五柱」と、それに続く「神世七代（かみのよななよ）十二柱」。
                        これら合わせた17柱の神々は、宇宙の生成プロセスそのものを表しています。<br />
                        国常立尊（大地の安定）から伊邪那岐・伊邪那美（生命の誕生）まで、世界の成り立ちが神名に込められています。
                    </p>
                </div>
            </div>

            <div className="mt-12 p-8 bg-gradient-to-r from-[#1a0b2e] to-[#000] border border-primary/30 rounded-lg">
                <h2 className="text-2xl font-serif text-center mb-6 text-primary">易 ✕ 神話 ＝ 神羅万象</h2>
                <p className="text-center leading-loose text-gray-300">
                    東洋の精緻なロジックである「64の易」と、<br />
                    日本の始原的なエネルギーである「17の神意」。<br />
                    この二つを融合させたのが、本サイト独自の<strong>『八十一占（神羅万象グリッド）』</strong>です。
                </p>
            </div>
        </div>
    );
};
