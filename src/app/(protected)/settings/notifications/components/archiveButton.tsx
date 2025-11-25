"use client"
import { useState } from "react";
import { IconButtonWithTooltip } from 'ikoncomponents';
import { Archive, House } from "lucide-react";


interface ArchiveButtonProps {
    viewArchived: boolean;
    setViewArchived: React.Dispatch<React.SetStateAction<boolean>>; // This type is for the setState function

}
const ArchiveButton: React.FC<ArchiveButtonProps> = ({ viewArchived, setViewArchived }) => {
    const [isModalOpen, setModalOpen] = useState(false); // State to control modal visibility

    // Toggle modal function
    const toggleModal = () => {
        setModalOpen((prev) => !prev);  // Toggle modal visibility
        setViewArchived((prev) => !prev);

    };
    return (
        <>
            <IconButtonWithTooltip tooltipContent={viewArchived ? "Main List" : "Archive List"} onClick={toggleModal}>{viewArchived ? <House /> : <Archive />}</IconButtonWithTooltip>
        </>
    )
}


export default ArchiveButton;


