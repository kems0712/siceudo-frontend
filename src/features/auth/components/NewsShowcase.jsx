import { mockNewsData } from './mockData';

const NewsShowcase = () => {
    return (
        <div className="w-full">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/20 pb-2">
                Últimas Noticias
            </h3>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 lg:gap-6 lg:max-h-[500px] lg:overflow-y-auto pr-2 custom-scrollbar">
                {mockNewsData.map((news) => (
                    <div
                        key={news.id}
                        className="bg-white/10 backdrop-blur-md dark:bg-slate-900/40 border border-white/20 dark:border-white/10 p-5 rounded-xl transition-transform hover:scale-[1.02] duration-300"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="text-white font-semibold text-lg leading-tight w-3/4">
                                {news.title}
                            </h4>
                            <span className="text-xs font-medium text-blue-200 bg-blue-900/50 px-2 py-1 rounded-md">
                                {news.date}
                            </span>
                        </div>
                        <p className="text-slate-200 text-sm mt-3 line-clamp-3">
                            {news.summary}
                        </p>
                    </div>
                ))}
            </div>

            {/* Inline styles for custom scrollbar hidden mostly, visible on hover */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.4);
                }
            `}</style>
        </div>
    );
};

export default NewsShowcase;
