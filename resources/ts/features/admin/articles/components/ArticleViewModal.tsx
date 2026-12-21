
import {
    CalendarDays,
    FileText,
    FolderOpen,
    Globe,
} from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type { Article } from "../types/articleTypes";
import DOMPurify from "dompurify";

interface ArticleViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    article: Article | null;
}

export default function ArticleViewModal({
    isOpen,
    onClose,
    article,
}: ArticleViewModalProps) {
    if (!article) return null;

    const publishedDate = article.published_at
        ? new Date(article.published_at.replace(" ", "T")).toLocaleString()
        : "Not scheduled";

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Article Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="flex h-52 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f4f6f8] sm:w-56">
                        {article.featured_image_url ? (
                            <img
                                src={article.featured_image_url}
                                alt={article.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <FileText
                                size={48}
                                className="text-[#8492a0]"
                            />
                        )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-3">
                        <div className="flex flex-wrap gap-2">
                            <Badge
                                variant={
                                    article.status === "published"
                                        ? "success"
                                        : "warning"
                                }
                            >
                                {article.status === "published"
                                    ? "Published"
                                    : "Draft"}
                            </Badge>

                            {article.category_name && (
                                <Badge variant="info">
                                    {article.category_name}
                                </Badge>
                            )}
                        </div>

                        <h2 className="text-xl font-semibold text-[#263b4a]">
                            {article.title}
                        </h2>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <Globe size={16} />
                            <span className="break-all">
                                /articles/{article.slug}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <FolderOpen size={16} />
                            {article.category_name || "No category"}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <CalendarDays size={16} />
                            {publishedDate}
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
                        Excerpt
                    </h3>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-[#64748b]">
                        {article.excerpt || "No excerpt available."}
                    </p>
                </div>

                <div>
    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
        Content
    </h3>

    <div className="max-h-96 overflow-y-auto rounded-lg border border-[#e9edf1] bg-[#fafbfc] p-4">
        {article.content ? (
            <div
                className="tiptap-editor break-words text-sm leading-7 text-[#526575]"
                dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(article.content),
                }}
            />
        ) : (
            <p className="text-sm text-[#8492a0]">
                No content available.
            </p>
        )}
    </div>
</div>
            </div>
        </Modal>
    );
}
