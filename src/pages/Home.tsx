import React, { useState } from 'react';
import { divinate, type DivinationResult } from '../logic/divination';
import { ResultModal } from '../components/ResultModal';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
    const [result, setResult] = useState<DivinationResult | null>(null);
    const [theme, setTheme] = useState("");

    const themes = ["展望", "受け取るべきこと", "望みの実現", "相手の気持ち", "人間関係", "仕事運", "金運"];

    const handleDivinate = (t: string) => {
        setTheme(t);
        // Add a small delay for "calculating" feel if needed, or instant
        const res = divinate();
        setResult(res);
    };

    return (
        <div className="flex flex-col items-center text-center">
            <motion.div
                initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                className="mb-8 p-1 rounded-lg bg-gradient-to-r from-transparent via-primary/20 to-transparent w-full"
            >
                <div className="bg-black/40 backdrop-blur-sm p-6 rounded border border-white/10">
                    <h1 className="text-3xl md:text-4xl font-serif text-primary mb-4 tracking-[0.2em] text-shadow-gold">
                        神羅万象・八十一占
                    </h1>
                    <p className="text-xs md:text-sm text-gray-300 leading-loose mb-6">
                        古来の<span className="text-primary font-bold">「易（64の現象）」</span>と、
                        神話の<span className="text-primary font-bold">「神代十七代（17の神意）」</span>を融合させた<br />
                        計81通りの『神羅万象グリッド』システム。<br />
                        量子力学が示す「観測による確率の収束」を体験してください。
                    </p>
                    <div className="text-[10px] text-gray-500 bg-white/5 p-3 rounded text-left mx-auto max-w-sm">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>生年月日不要</li>
                            <li>占いたいことをイメージして三回宙に問い、ボタンを押してください。</li>
                        </ul>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
                {themes.map((t, i) => (
                    <motion.button
                        key={t}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => handleDivinate(t)}
                        className="group relative overflow-hidden p-4 rounded border border-primary/30 bg-white/5 hover:bg-white/10 transition-all active:scale-95"
                    >
                        <div className="absolute inset-0 bg-primary/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                        <span className="font-serif tracking-widest text-lg">{t}</span>
                    </motion.button>
                ))}
            </div>

            <ResultModal result={result} theme={theme} onClose={() => setResult(null)} />
        </div>
    );
};
