export const PRESET_COLORS = [
  { name: 'Pure White', color: '#F5F3EF' },
  { name: 'Midnight Black', color: '#08090B' },
  { name: 'Primary Orange', color: '#EA8000' },
  { name: 'Warm Amber', color: '#F59E0B' },
  { name: 'Soft Apricot', color: '#FFB74D' },
  { name: 'Deep Orange', color: '#C86D00' },
  { name: 'Charcoal Surface', color: '#15171D' },
  { name: 'Emerald Green', color: '#22C55E' },
  { name: 'Cyber Cyan', color: '#06B6D4' },
  { name: 'Coral Rose', color: '#FB7185' },
  { name: 'Soft Lavender', color: '#C084FC' },
  { name: 'Cool Slate', color: '#94A3B8' }
];

export const FONT_SIZES = [
  { label: 'Small (13px)', size: '0.85rem' },
  { label: 'Normal (16px)', size: '1rem' },
  { label: 'Medium (19px)', size: '1.2rem' },
  { label: 'Large (24px)', size: '1.5rem' },
  { label: 'X-Large (28px)', size: '1.75rem' },
  { label: 'Huge (34px)', size: '2.1rem' },
  { label: 'Jumbo (42px)', size: '2.6rem' },
  { label: 'Display (52px)', size: '3.25rem' },
  { label: 'Titan (64px)', size: '4rem' }
];

export const FONT_FAMILIES = [
  { label: 'Cute Sans (Outfit)', font: 'var(--font-cute)' },
  { label: 'Code Mono (JetBrains)', font: 'var(--font-mono)' },
  { label: 'Classic Serif (Georgia)', font: 'Georgia, serif' }
];

let savedRange = null;

if (typeof window !== 'undefined') {
  const updateSavedRange = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      savedRange = sel.getRangeAt(0).cloneRange();
    }
  };
  document.addEventListener('selectionchange', updateSavedRange);
  window.addEventListener('mouseup', updateSavedRange);
  window.addEventListener('touchend', updateSavedRange);
}

export function getSavedSelectionRange() {
  const sel = window.getSelection();
  if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
    savedRange = sel.getRangeAt(0).cloneRange();
  }
  return savedRange;
}

export function setSavedSelectionRange(range) {
  if (range) {
    savedRange = range.cloneRange ? range.cloneRange() : range;
  }
}

export function applyStyleToSelection(styles, onContentChange, targetRange = null) {
  const selection = window.getSelection();
  let range = null;

  if (targetRange && !targetRange.collapsed) {
    range = targetRange;
  } else if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
    range = selection.getRangeAt(0);
  } else if (savedRange && !savedRange.collapsed) {
    range = savedRange;
  }

  if (!range) return;

  const anchorNode = range.startContainer;
  const element = anchorNode?.nodeType === 1 ? anchorNode : anchorNode?.parentElement;
  const editableParent = element?.closest('[data-rich-editable="true"], .rich-inline-editable, [contenteditable="true"], [data-rich-field]');

  if (styles.clear) {
    const text = range.toString();
    const parentSpan = element?.closest('span');
    if (parentSpan && parentSpan.textContent === text) {
      parentSpan.replaceWith(document.createTextNode(text));
    } else {
      range.deleteContents();
      range.insertNode(document.createTextNode(text));
    }
    if (editableParent) {
      editableParent.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (onContentChange) onContentChange(editableParent, element);
    return;
  }

  const span = document.createElement('span');
  if (styles.color) {
    span.style.setProperty('color', styles.color, 'important');
  }
  if (styles.fontSize) span.style.fontSize = styles.fontSize;
  if (styles.fontFamily) span.style.fontFamily = styles.fontFamily;
  if (styles.fontWeight) span.style.fontWeight = styles.fontWeight;
  if (styles.fontStyle) span.style.fontStyle = styles.fontStyle;
  if (styles.backgroundColor) {
    span.style.backgroundColor = styles.backgroundColor;
    span.style.padding = '2px 5px';
    span.style.borderRadius = '4px';
  }

  try {
    const fragment = range.extractContents();
    span.appendChild(fragment);
    range.insertNode(span);

    // Keep the formatted text selected so owner can apply multiple styles in succession
    const newRange = document.createRange();
    newRange.selectNodeContents(span);
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(newRange);
    }
    savedRange = newRange.cloneRange();

    if (editableParent) {
      editableParent.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (onContentChange) onContentChange(editableParent, element);
  } catch (err) {
    console.error('Error applying rich text formatting:', err);
  }
}
