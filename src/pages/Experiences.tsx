import React from 'react';
import { motion } from 'framer-motion';
import { Star, Zap } from 'lucide-react';

const testimonials = [
    {
        name: "K.S様 (30代・経営者)",
        title: "「神意介入」で撤退を決断し、危機を回避。",
        body: "新規事業の拡大で迷っていた時、第15卦「地山謙」と共に【豊雲野神】のオーバーライドが出ました。「枠に囚われるな」という神託と、易の「謙虚さ」のメッセージにハッとし、急拡大の方針を白紙に。直後に市場が暴落しましたが、当社は無傷でした。あの「強制介入」がなければ終わっていました。",
        type: "OVERRIDE"
    },
    {
        name: "M.Y様 (20代・アーティスト)",
        title: "スランプからの脱出。",
        body: "創作活動で行き詰まっていましたが、【角杙神（つのぐいのかみ）】の「生命の萌芽」という言葉に救われました。「土を突き破れ」という力強いメッセージが、私の背中を押してくれました。その後に描いた作品がコンクールで入賞。目に見えない力の後押しを実感しています。",
        type: "GOD"
    },
    {
        name: "T.H様 (40代・会社員)",
        title: "人間関係の悩みが霧散。",
        body: "職場の人間関係で悩んでいましたが、第59卦「風水渙」が出ました。「悩みが霧散する、遠出が吉」という言葉に従い、週末に一人旅へ。そこで偶然の出会いがあり、転職を決意。今では素晴らしい環境で働けています。易のロジックは驚くほど正確です。",
        type: "ICHING"
    }
];

export const Experiences: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto pb-20">
            <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-serif text-primary mb-12 border-b border-primary/30 pb-4"
            >
                体験談
                <span className="block text-sm font-sans text-gray-400 mt-2 tracking-normal">Experiences & Testimonials</span>
            </motion.h1>

            <div className="grid gap-8">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors relative overflow-hidden"
                    >
                        {t.type === 'OVERRIDE' && (
                            <div className="absolute top-0 right-0 p-2 bg-red-900/50 text-red-200 text-xs font-bold flex items-center gap-1 rounded-bl">
                                <Zap size={12} fill="currentColor" /> 神意介入
                            </div>
                        )}
                        {t.type === 'GOD' && (
                            <div className="absolute top-0 right-0 p-2 bg-yellow-900/50 text-yellow-200 text-xs font-bold flex items-center gap-1 rounded-bl">
                                <Star size={12} fill="currentColor" /> 神意顕現
                            </div>
                        )}

                        <h3 className="text-xl font-serif text-primary mb-2">{t.title}</h3>
                        <div className="text-xs text-gray-400 mb-4">{t.name}</div>
                        <p className="text-gray-300 text-sm leading-loose text-justify">
                            {t.body}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 p-8 text-center bg-gradient-to-br from-black to-[#1a0b2e] rounded border border-primary/20">
                <h3 className="text-lg font-serif text-accent mb-4">あなたの体験をお聞かせください</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    「神羅万象グリッド」によって運命が変わった瞬間を募集しています。<br />
                    オーバーライドの衝撃、易の的中など、あなたの物語をお寄せください。
                </p>
                <button className="px-6 py-2 bg-white/5 border border-white/20 rounded hover:bg-primary/20 hover:border-primary/50 transition-all text-sm">
                    体験談を投稿する
                </button>
            </div>
        </div>
    );
};
