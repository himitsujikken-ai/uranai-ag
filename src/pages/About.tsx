import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto pb-20">
            <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-serif text-primary mb-12"
            >
                システム解説
            </motion.h1>

            <div className="space-y-12">
                <section>
                    <h3 className="text-xl font-bold text-accent mb-4">８１グリッドの謎</h3>
                    <p className="text-gray-300 leading-relaxed">
                        通常の易占いは「64通り」です。<br />
                        しかし、9×9＝81という数字は、数秘術的にも「最大陽数（9）の二乗」であり、完成と充満を表す神聖な数字です。<br />
                        このシステムでは、通常の64卦に加え、残りの17枠に「神代十七代」の神意を配置しました。これにより、合計81通りの運命グリッドが形成されます。
                    </p>
                </section>

                <section>
                    <h3 className="text-xl font-bold text-primary mb-4">オーバーライド（神意介入）</h3>
                    <p className="text-gray-300 leading-relaxed">
                        運命は決まりきったものではありません。時には、論理を超えた「奇跡」や「強制介入」が起こります。<br />
                        本システムでは、通常の易の結果が出た場合でも、稀に「オーバーライド（神意介入）」が発生します。<br />
                        これは、神話の神々があなたの運命に直接メッセージを届ける、特別な瞬間です。
                    </p>
                </section>

                <div className="grid grid-cols-3 gap-4 text-center mt-12 p-6 bg-white/5 rounded border border-white/10">
                    <div className="p-4">
                        <div className="text-3xl mb-2">64</div>
                        <div className="text-xs text-gray-400">易（現象）</div>
                    </div>
                    <div className="flex items-center justify-center text-xl text-primary">+</div>
                    <div className="p-4">
                        <div className="text-3xl mb-2">17</div>
                        <div className="text-xs text-gray-400">神（意思）</div>
                    </div>
                    <div className="col-span-3 border-t border-white/10 pt-4 mt-2">
                        <div className="text-5xl font-serif text-primary text-shadow-gold">81</div>
                        <div className="text-sm mt-2">SHINRA - BANSHO</div>
                    </div>
                </div>
            </div>
        </div>
    );
};  
