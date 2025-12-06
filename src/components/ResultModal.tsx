import React, { useRef } from 'react';
import type { DivinationResult } from '../logic/divination';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import { X, Share2, Send } from 'lucide-react';
import clsx from 'clsx';

interface ResultModalProps {
    result: DivinationResult | null;
    theme: string;
    onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ result, theme, onClose }) => {
    const captureRef = useRef<HTMLDivElement>(null);

    if (!result) return null;

    const handleShareImage = async () => {
        if (!captureRef.current) return;
        try {
            const canvas = await html2canvas(captureRef.current, { backgroundColor: null, scale: 2 });
            canvas.toBlob(async (blob) => {
                if (!blob) return;
                const file = new File([blob], "uranai_result.png", { type: "image/png" });
                if (navigator.share && navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: '神羅万象占いの結果',
                        text: '私の運命が示されました。 #神羅万象占'
                    });
                } else {
                    const link = document.createElement("a");
                    link.download = "uranai_result.png";
                    link.href = canvas.toDataURL();
                    link.click();
                }
            });
        } catch (e) {
            console.error(e);
            alert("画像の保存に失敗しました");
        }
    };

    // Helper to generate share text
    const getShareText = () => {
        if (result.type === 'GOD') return `【神意顕現】${result.god.n}が出ました。\n問：${theme}\n#神羅万象占`;
        if (result.type === 'OVERRIDE') return `【神意介入】${result.iching.k} × ${result.god.n}。\n問：${theme}\n#神羅万象占`;
        return `【現象】${result.iching.k}が出ました。\n問：${theme}\n#神羅万象占`;
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            >
                <div className="w-full max-w-md flex flex-col gap-6 my-auto">

                    {/* Capture Area */}
                    <div
                        ref={captureRef}
                        className={clsx(
                            "relative p-8 rounded-lg border-2 shadow-2xl text-center overflow-hidden transition-all",
                            result.type === 'GOD' && "border-primary bg-gradient-to-br from-[#2c2507] to-black text-primary shadow-primary/30",
                            result.type === 'ICHING' && "border-[#4a6fa5] bg-gradient-to-br from-[#1e2a38] to-[#131a25] text-[#e0f7fa]",
                            result.type === 'OVERRIDE' && "border-[#e0aa3e] bg-gradient-to-b from-[#102027] via-[#1c3b4a] to-[#463815] text-white"
                        )}
                    >
                        {/* Symbol */}
                        <div className="text-6xl mb-4 animate-pulse">
                            {result.type === 'GOD' && (result.roll === 81 ? "✨" : "⛩️")}
                            {result.type === 'ICHING' && "☯"}
                            {result.type === 'OVERRIDE' && "☯"}
                        </div>

                        {/* Main Name */}
                        <h2 className="text-3xl font-serif font-bold tracking-widest mb-2">
                            {result.type === 'GOD' ? result.god.n : result.iching.k}
                        </h2>
                        <p className="text-xs opacity-70 mb-6 tracking-wider">
                            {result.type === 'GOD' ? result.god.r : result.iching.r}
                        </p>

                        {/* Sub Info */}
                        <div className="text-sm opacity-80 mb-6 font-mono border-b border-white/10 pb-2">
                            問：{theme} <br />
                            {result.type === 'GOD' && "【神意顕現】"}
                            {result.type === 'ICHING' && `現象：第${result.roll}卦`}
                            {result.type === 'OVERRIDE' && `現象：第${result.roll}卦`}
                        </div>

                        {/* Description */}
                        <div className="text-left text-sm leading-relaxed p-4 bg-black/20 rounded mb-4">
                            {result.type === 'GOD' ? (
                                <div dangerouslySetInnerHTML={{ __html: result.god.d }} />
                            ) : (
                                <div>{result.iching.d}</div>
                            )}
                        </div>

                        {/* Override Specific */}
                        {result.type === 'OVERRIDE' && (
                            <div className="mt-6 animate-slide-up">
                                <div className="text-red-400 font-bold tracking-[0.2em] mb-4 drop-shadow-lg animate-pulse">⚡️ 神意介入 ⚡️</div>
                                <div className="bg-black/40 border border-primary/50 p-4 rounded text-left">
                                    <div className="font-bold text-primary mb-2">【{result.god.n}】の神託：</div>
                                    <div className="text-sm text-gray-200" dangerouslySetInnerHTML={{ __html: result.god.d }} />
                                    <div className="text-[10px] opacity-60 mt-3 text-center">※宇宙の律動により、運命は再定義されました。</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 w-full">
                        <button onClick={handleShareImage} className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 rounded font-bold flex items-center justify-center gap-2 hover:brightness-110">
                            <Share2 size={18} /> 画像でシェア
                        </button>
                        <div className="flex gap-2">
                            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(getShareText())}`} target="_blank" rel="noreferrer" className="flex-1 py-3 bg-black border border-gray-700 rounded flex items-center justify-center gap-2 text-sm hover:bg-gray-900">
                                𝕏 Post
                            </a>
                            <a href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(getShareText())}`} target="_blank" rel="noreferrer" className="flex-1 py-3 bg-[#06c755] rounded flex items-center justify-center gap-2 text-sm hover:brightness-110">
                                <Send size={18} /> LINE
                            </a>
                        </div>
                        <button onClick={onClose} className="mt-2 py-2 text-gray-500 hover:text-white flex items-center justify-center gap-2">
                            <X size={18} /> 閉じる
                        </button>
                    </div>

                </div>
            </motion.div>
        </AnimatePresence>
    );
};
