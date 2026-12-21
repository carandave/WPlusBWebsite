import Modal from "../../../../components/ui/Modal";
import VideoForm from "./VideoForm";

import type {
    Video,
    VideoFormData,
} from "../types/videoTypes";

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    video?: Video | null;
    onSubmit: (data: VideoFormData) => void;
    isLoading?: boolean;
}

export default function VideoModal({
    isOpen,
    onClose,
    video,
    onSubmit,
    isLoading = false,
}: VideoModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={video ? "Edit Video" : "Create Video"}
            size="xl"
        >
            <VideoForm
                video={video}
                onSubmit={onSubmit}
                onCancel={onClose}
                isLoading={isLoading}
            />
        </Modal>
    );
}