import { createComponent, type EventName } from '@lit/react'
import React from 'react'

// Form components
import { MellowButton } from '../components/button/button.js'
import { MellowInput } from '../components/input/input.js'
import { MellowTextarea } from '../components/textarea/textarea.js'
import { MellowCheckbox } from '../components/checkbox/checkbox.js'
import { MellowRadio } from '../components/radio/radio.js'
import { MellowRadioGroup } from '../components/radio/radio-group.js'
import { MellowSwitch } from '../components/switch/switch.js'
import { MellowSelect } from '../components/select/select.js'
import { MellowOption } from '../components/select/option.js'
import { MellowFormField } from '../components/form-field/form-field.js'
import { MellowDatepicker } from '../components/datepicker/datepicker.js'
import { MellowDateRangeSelect } from '../components/date-range-select/date-range-select.js'

// Primitives
import { MellowIcon } from '../components/icon/icon.js'
import { MellowBadge } from '../components/badge/badge.js'
import { MellowTag } from '../components/tag/tag.js'
import { MellowDivider } from '../components/divider/divider.js'

// Layout
import { MellowCard } from '../components/card/card.js'
import { MellowStack } from '../components/stack/stack.js'
import { MellowGrid } from '../components/grid/grid.js'

// Feedback
import { MellowAlert } from '../components/alert/alert.js'
import { MellowToast } from '../components/toast/toast.js'
import { MellowSpinner } from '../components/spinner/spinner.js'
import { MellowSkeleton } from '../components/skeleton/skeleton.js'
import { MellowProgress } from '../components/progress/progress.js'
import { MellowStepper } from '../components/progress/stepper.js'
import { MellowStepperDots } from '../components/progress/stepper-dots.js'
import { MellowStep } from '../components/progress/step.js'
import { MellowStepTimeline } from '../components/progress/step-timeline.js'

// Overlay
import { MellowDialog } from '../components/dialog/dialog.js'
import { MellowPopover } from '../components/popover/popover.js'
import { MellowTooltip } from '../components/tooltip/tooltip.js'
import { MellowDropdown } from '../components/dropdown/dropdown.js'
import { MellowDropdownItem } from '../components/dropdown/dropdown-item.js'

// Navigation
import { MellowTabs } from '../components/tabs/tabs.js'
import { MellowTab } from '../components/tabs/tab.js'
import { MellowTabPanel } from '../components/tabs/tab-panel.js'
import { MellowBreadcrumb } from '../components/breadcrumb/breadcrumb.js'
import { MellowBreadcrumbItem } from '../components/breadcrumb/breadcrumb-item.js'
import { MellowLink } from '../components/link/link.js'
import { MellowPagination } from '../components/pagination/pagination.js'

// Data
import { MellowAvatar } from '../components/avatar/avatar.js'
import { MellowTable } from '../components/table/table.js'
import { MellowAccordion } from '../components/accordion/accordion.js'
import { MellowAccordionItem } from '../components/accordion/accordion-item.js'

// --- Form ---

export const MellowButtonReact = createComponent({
  tagName: 'mellow-button',
  elementClass: MellowButton,
  react: React,
})

export const MellowInputReact = createComponent({
  tagName: 'mellow-input',
  elementClass: MellowInput,
  react: React,
  events: {
    onMellowInput: 'mellow-input' as EventName<CustomEvent<{ value: string }>>,
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
  },
})

export const MellowTextareaReact = createComponent({
  tagName: 'mellow-textarea',
  elementClass: MellowTextarea,
  react: React,
  events: {
    onMellowInput: 'mellow-input' as EventName<CustomEvent<{ value: string }>>,
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
  },
})

export const MellowCheckboxReact = createComponent({
  tagName: 'mellow-checkbox',
  elementClass: MellowCheckbox,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ checked: boolean }>>,
  },
})

export const MellowRadioReact = createComponent({
  tagName: 'mellow-radio',
  elementClass: MellowRadio,
  react: React,
})

export const MellowRadioGroupReact = createComponent({
  tagName: 'mellow-radio-group',
  elementClass: MellowRadioGroup,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
  },
})

export const MellowSwitchReact = createComponent({
  tagName: 'mellow-switch',
  elementClass: MellowSwitch,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ checked: boolean }>>,
  },
})

export const MellowSelectReact = createComponent({
  tagName: 'mellow-select',
  elementClass: MellowSelect,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
  },
})

export const MellowOptionReact = createComponent({
  tagName: 'mellow-option',
  elementClass: MellowOption,
  react: React,
})

export const MellowFormFieldReact = createComponent({
  tagName: 'mellow-form-field',
  elementClass: MellowFormField,
  react: React,
})

export const MellowDatepickerReact = createComponent({
  tagName: 'mellow-datepicker',
  elementClass: MellowDatepicker,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
    onMellowSelect: 'mellow-select' as EventName<CustomEvent<{ value: string }>>,
  },
})

export const MellowDateRangeSelectReact = createComponent({
  tagName: 'mellow-date-range-select',
  elementClass: MellowDateRangeSelect,
  react: React,
  events: {
    onMellowChange: 'mellow-change' as EventName<CustomEvent<{ value: string }>>,
  },
})

// --- Primitives ---

export const MellowIconReact = createComponent({
  tagName: 'mellow-icon',
  elementClass: MellowIcon,
  react: React,
})

export const MellowBadgeReact = createComponent({
  tagName: 'mellow-badge',
  elementClass: MellowBadge,
  react: React,
})

export const MellowTagReact = createComponent({
  tagName: 'mellow-tag',
  elementClass: MellowTag,
  react: React,
  events: {
    onMellowRemove: 'mellow-remove' as EventName<CustomEvent>,
    onMellowSelect: 'mellow-select' as EventName<CustomEvent<{ selected: boolean }>>,
  },
})

export const MellowDividerReact = createComponent({
  tagName: 'mellow-divider',
  elementClass: MellowDivider,
  react: React,
})

// --- Layout ---

export const MellowCardReact = createComponent({
  tagName: 'mellow-card',
  elementClass: MellowCard,
  react: React,
})

export const MellowStackReact = createComponent({
  tagName: 'mellow-stack',
  elementClass: MellowStack,
  react: React,
})

export const MellowGridReact = createComponent({
  tagName: 'mellow-grid',
  elementClass: MellowGrid,
  react: React,
})

// --- Feedback ---

export const MellowAlertReact = createComponent({
  tagName: 'mellow-alert',
  elementClass: MellowAlert,
  react: React,
  events: {
    onMellowDismiss: 'mellow-dismiss' as EventName<CustomEvent>,
  },
})

export const MellowToastReact = createComponent({
  tagName: 'mellow-toast',
  elementClass: MellowToast,
  react: React,
  events: {
    onMellowDismiss: 'mellow-dismiss' as EventName<CustomEvent>,
  },
})

export const MellowSpinnerReact = createComponent({
  tagName: 'mellow-spinner',
  elementClass: MellowSpinner,
  react: React,
})

export const MellowSkeletonReact = createComponent({
  tagName: 'mellow-skeleton',
  elementClass: MellowSkeleton,
  react: React,
})

export const MellowProgressReact = createComponent({
  tagName: 'mellow-progress',
  elementClass: MellowProgress,
  react: React,
})

export const MellowStepperReact = createComponent({
  tagName: 'mellow-stepper',
  elementClass: MellowStepper,
  react: React,
})

export const MellowStepperDotsReact = createComponent({
  tagName: 'mellow-stepper-dots',
  elementClass: MellowStepperDots,
  react: React,
})

export const MellowStepReact = createComponent({
  tagName: 'mellow-step',
  elementClass: MellowStep,
  react: React,
})

export const MellowStepTimelineReact = createComponent({
  tagName: 'mellow-step-timeline',
  elementClass: MellowStepTimeline,
  react: React,
})

// --- Overlay ---

export const MellowDialogReact = createComponent({
  tagName: 'mellow-dialog',
  elementClass: MellowDialog,
  react: React,
  events: {
    onMellowClose: 'mellow-close' as EventName<CustomEvent>,
  },
})

export const MellowPopoverReact = createComponent({
  tagName: 'mellow-popover',
  elementClass: MellowPopover,
  react: React,
  events: {
    onMellowToggle: 'mellow-toggle' as EventName<CustomEvent<{ open: boolean }>>,
  },
})

export const MellowTooltipReact = createComponent({
  tagName: 'mellow-tooltip',
  elementClass: MellowTooltip,
  react: React,
})

export const MellowDropdownReact = createComponent({
  tagName: 'mellow-dropdown',
  elementClass: MellowDropdown,
  react: React,
  events: {
    onMellowSelect: 'mellow-select' as EventName<CustomEvent<{ value: string }>>,
    onMellowSearch: 'mellow-search' as EventName<CustomEvent<{ query: string }>>,
  },
})

export const MellowDropdownItemReact = createComponent({
  tagName: 'mellow-dropdown-item',
  elementClass: MellowDropdownItem,
  react: React,
})

// --- Navigation ---

export const MellowTabsReact = createComponent({
  tagName: 'mellow-tabs',
  elementClass: MellowTabs,
  react: React,
  events: {
    onMellowTabChange: 'mellow-tab-change' as EventName<CustomEvent<{ index: number }>>,
  },
})

export const MellowTabReact = createComponent({
  tagName: 'mellow-tab',
  elementClass: MellowTab,
  react: React,
})

export const MellowTabPanelReact = createComponent({
  tagName: 'mellow-tab-panel',
  elementClass: MellowTabPanel,
  react: React,
})

export const MellowBreadcrumbReact = createComponent({
  tagName: 'mellow-breadcrumb',
  elementClass: MellowBreadcrumb,
  react: React,
})

export const MellowBreadcrumbItemReact = createComponent({
  tagName: 'mellow-breadcrumb-item',
  elementClass: MellowBreadcrumbItem,
  react: React,
})

export const MellowLinkReact = createComponent({
  tagName: 'mellow-link',
  elementClass: MellowLink,
  react: React,
})

export const MellowPaginationReact = createComponent({
  tagName: 'mellow-pagination',
  elementClass: MellowPagination,
  react: React,
  events: {
    onMellowPageChange: 'mellow-page-change' as EventName<CustomEvent<{ page: number }>>,
  },
})

// --- Data ---

export const MellowAvatarReact = createComponent({
  tagName: 'mellow-avatar',
  elementClass: MellowAvatar,
  react: React,
})

export const MellowTableReact = createComponent({
  tagName: 'mellow-table',
  elementClass: MellowTable,
  react: React,
  events: {
    onMellowSort: 'mellow-sort' as EventName<CustomEvent<{ column: string; direction: string }>>,
    onMellowPageChange: 'mellow-page-change' as EventName<CustomEvent<{ page: number }>>,
    onMellowPageSizeChange: 'mellow-page-size-change' as EventName<CustomEvent<{ pageSize: number }>>,
  },
})

export const MellowAccordionReact = createComponent({
  tagName: 'mellow-accordion',
  elementClass: MellowAccordion,
  react: React,
})

export const MellowAccordionItemReact = createComponent({
  tagName: 'mellow-accordion-item',
  elementClass: MellowAccordionItem,
  react: React,
  events: {
    onMellowToggle: 'mellow-toggle' as EventName<CustomEvent<{ open: boolean }>>,
  },
})
