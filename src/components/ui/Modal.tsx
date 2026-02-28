import { useEffect, useRef } from "react";

type ModalSize = "sm" | "md" | "lg" | "xl";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: ModalSize;
  children: React.ReactNode;
  fondoClickeable?: boolean;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-7xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  size = "md",
  children,
  fondoClickeable = false
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialogRef.current) return;

    if (isOpen) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={onClose}
    >
      <div className={`modal-box relative ${SIZE_CLASSES[size]}`}>
        
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </button>

        {/* Título */}
        <h3 className="font-semibold text-lg mb-4">
          {title}
        </h3>

        {/* Contenido dinámico */}
        <div>
          {children}
        </div>
      </div>

      {/* Fondo clickeable */}
      {fondoClickeable && (
        <form method="dialog" className="modal-backdrop">
          <button onClick={onClose}>close</button>
        </form>
      )}
    </dialog>
  );
}