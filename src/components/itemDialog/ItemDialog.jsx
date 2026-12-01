import "./ItemDialog.css";
import { useState } from "react";
import DetailsDialog from "./details_dialog/DetailsDialog";
import DeleteDialog from "./delete_dialog/DeleteDialog";
import EditDialog from "./edit_dialog/EditDialog";

const ItemDialog = ({item, onClose, updateMenuItem, hideMenuItem}) => {
    const [showContent, setShowContent] = useState("details");

    const showEdit = (e) => {
        e.preventDefault();
        setShowContent("edit");
    };

    const showDelete = (e) => {
        e.preventDefault();
        setShowContent("delete");
    };

    return (
        <div id="item-dialog" className="w3-modal">
            <div className="w3-modal-content">
                <div className="w3-container">
                    <span id="dialog-close" className="w3-button w3-display-topright"
                        onClick={onClose}>
                        &times;</span>
                </div>
                <div id="item-dialog-content">
                    {showContent === "details" ? (
                        <DetailsDialog 
                            item={item}
                            showEdit={showEdit}
                            showDelete={showDelete}
                        />
                    ) : showContent === "edit" ? (
                        <EditDialog 
                            menuItem={item}
                            name={item.name}
                            category={item.category}
                            description={item.description}
                            price={item.price}
                            main_image={item.img_name}
                            closeDialog={() => setShowContent("details")}
                            updateMenuItem={updateMenuItem}
                        />
                    ) : (
                        <DeleteDialog 
                            menuItem={item}
                            name={item.name}
                            closeDialog={() => setShowContent("details")}
                            hideMenuItem={() => {
                                if (hideMenuItem) {
                                    hideMenuItem(item._id);
                                }
                                onClose();
                            }}
                        />
                    )}
                </div>
            </div>
        </div>
    )
};

export default ItemDialog;