import React from 'react';
import { motion } from 'framer-motion';

export const Science: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-12 pb-20">
            <section>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-serif text-primary mb-8 border-b border-primary/30 pb-4"
                >
                    科学と易学の融合
                    <span className="block text-sm font-sans text-gray-400 mt-2 tracking-normal">Science & I Ching</span>
                </motion.h1>
            </section>

            <Section delay={0.2} title="ライプニッツと二進法">
                <p>
                    17世紀の数学者、ゴットフリート・ヴィルヘルム・ライプニッツは、現代のコンピュータの基礎となる「二進法（0と1の計算）」を発見しました。
                    彼は、中国から伝わった『易経（I Ching）』の六十四卦図を見て驚愕しました。
                </p>
                <p className="mt-4">
                    陰（−−）を0、陽（ー）を1と置き換えると、易の六十四卦は0から63までの二進数を完璧に表していたのです。
                    ライプニッツは「全宇宙は0と1で記述できる」とし、その古代の知恵に深い敬意を抱きました。
                    これが、現代のデジタル社会の原点とも言えます。
                </p>
            </Section>

            <Section delay={0.4} title="ニールス・ボーアと相補性">
                <p>
                    量子力学の父、ニールス・ボーアは「相補性（Complementarity）」という概念を提唱しました。
                    光は「波」であり同時に「粒子」であるという、相反する性質を併せ持つことです。
                </p>
                <p className="mt-4">
                    ボーアはこの概念が東洋の「陰陽」に通じると確信しました。
                    彼が爵位を授与された際、その家紋には「太極図（陰陽魚）」を選び、
                    ラテン語で<em>"Contraria Sunt Complementa"（対立するものは補完し合う）</em>と刻みました。
                    量子力学の世界観は、易の思想と深く共鳴しているのです。
                </p>
            </Section>

            <Section delay={0.6} title="観測と確率の収束">
                <p>
                    量子力学において、素粒子は観測されるまで「確率の雲（重ね合わせの状態）」として存在し、
                    観測した瞬間に一つの状態に「収束」します（波動関数の収縮）。
                </p>
                <p className="mt-4">
                    占いもまた同じ構造を持ちます。
                    あなたの未来は無限の可能性（確率の雲）として広がっていますが、
                    あなたが「問い」を発し、サイコロやコイン（あるいはこのアプリ）を通じて「観測」した瞬間、
                    運命は一つの形（卦）として収束し、現実化のプロセスが始まるのです。
                </p>
            </Section>
        </div>
    );
};

const Section: React.FC<{ title: string; children: React.ReactNode; delay: number }> = ({ title, children, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-white/5 p-8 rounded-lg border border-white/10"
    >
        <h2 className="text-2xl font-serif text-primary/80 mb-6">{title}</h2>
        <div className="text-gray-300 leading-relaxed space-y-4 text-justify">
            {children}
        </div>
    </motion.div>
);
