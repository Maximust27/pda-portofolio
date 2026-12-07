import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type DropdownOption<T extends string> = {
  value: T;
  label: string;
  icon?: ReactNode;
};

type DropdownProps<T extends string> = {
  label: string;
  value: T;
  options: readonly DropdownOption<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** Optional SSR-safe visual value. Its visible text supplies the trigger value label. */
  valueContent?: ReactNode;
  placement?: "overlay" | "inline";
};

// Client-side choice menu primitive. Import from an interactive client component.
// For route navigation, prefer real links (including the existing language links).
export function Dropdown<T extends string>({
  label, value, options, onChange, disabled = false, valueContent, placement = "overlay",
}: DropdownProps<T>) {
  const id = useId();
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const menuId = `${id}-menu`;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const initialFocus = useRef(0);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];
  const visible = open && !disabled && options.length > 0;

  function focusItem(index: number) {
    if (options.length === 0) return;
    const wrapped = (index + options.length) % options.length;
    items.current[wrapped]?.focus();
  }

  function openMenu(index = Math.max(0, selectedIndex)) {
    if (disabled || options.length === 0) return;
    initialFocus.current = index;
    setOpen(true);
  }

  function closeMenu(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  }

  useEffect(() => {
    if (!visible) return;
    items.current[initialFocus.current]?.focus();

    function handleOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [visible]);

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const index = event.key === "ArrowDown" ? 0 : options.length - 1;
      if (visible) focusItem(index);
      else openMenu(index);
    } else if (event.key === "Escape" && visible) {
      event.preventDefault();
      closeMenu(true);
    }
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = items.current.findIndex((item) => item === document.activeElement);
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusItem(current < 0 ? 0 : current + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusItem(current < 0 ? options.length - 1 : current - 1);
        break;
      case "Home":
        event.preventDefault();
        focusItem(0);
        break;
      case "End":
        event.preventDefault();
        focusItem(options.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        closeMenu(true);
        break;
      case "Tab":
        // Move from the trigger in the normal tab sequence; never trap focus.
        closeMenu(true);
        break;
      default:
        // Single-character search among the visible localized labels.
        if (event.key.length === 1 && event.key !== " " && !event.altKey && !event.ctrlKey && !event.metaKey && !event.nativeEvent.isComposing) {
          const character = event.key.toLocaleLowerCase();
          for (let offset = 1; offset <= options.length; offset += 1) {
            const index = (Math.max(-1, current) + offset) % options.length;
            if (options[index].label.toLocaleLowerCase().startsWith(character)) {
              event.preventDefault();
              focusItem(index);
              break;
            }
          }
        }
    }
  }

  return (
    <div
      ref={root}
      className="pda-dropdown pda-stack"
      data-placement={placement}
      data-gap="tight"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <span id={labelId} className="type-label">{label}</span>
      <div className="pda-dropdown-anchor">
        <button
          ref={trigger}
          type="button"
          className="pda-dropdown-trigger squircle type-control pda-transition"
          data-shape="control"
          aria-labelledby={`${labelId} ${valueId}`}
          aria-haspopup="menu"
          aria-expanded={visible}
          aria-controls={visible ? menuId : undefined}
          disabled={disabled || options.length === 0}
          onClick={() => visible ? closeMenu(true) : openMenu()}
          onKeyDown={onTriggerKeyDown}
        >
          {valueContent === undefined ? (
            <>
              {selected?.icon && <span aria-hidden="true" className="pda-dropdown-icon">{selected.icon}</span>}
              <span id={valueId} className="pda-dropdown-value">{selected?.label ?? label}</span>
            </>
          ) : (
            <span id={valueId} className="pda-dropdown-value">{valueContent}</span>
          )}
          <ChevronDown aria-hidden="true" className="pda-dropdown-chevron" />
        </button>

        {visible && (
          <div
            id={menuId}
            role="menu"
            aria-labelledby={labelId}
            className="pda-dropdown-menu squircle"
            data-shape="md"
            onKeyDown={onMenuKeyDown}
          >
            {options.map((option, index) => (
              <button
                key={option.value}
                ref={(node) => { items.current[index] = node; }}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === value}
                tabIndex={-1}
                className="pda-dropdown-option squircle type-control pda-transition"
                data-shape="sm"
                onClick={() => {
                  onChange(option.value);
                  closeMenu(true);
                }}
              >
                {option.icon && <span aria-hidden="true" className="pda-dropdown-icon">{option.icon}</span>}
                <span className="pda-dropdown-value">{option.label}</span>
                <span aria-hidden="true" className="pda-dropdown-check">
                  {option.value === value && <Check />}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
