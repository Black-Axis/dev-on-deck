# dev-on-deck

dev-on-deck ("development on deck") is a framework-free kit of base UI components. Developers and AI agents copy the components into their own projects to build websites.

## People

**Consumer**:
A developer or AI agent who takes components from dev-on-deck into their own project.
_Avoid_: User, client, customer

## Components

**Component**:
A self-contained, reusable piece of UI (for example a button, dialog or tabs) that is shipped as markup, styles, optional behavior and metadata.
_Avoid_: Widget, element, module, template

**Part**:
A named piece of a component's anatomy, such as the icon in a button or the header of a dialog.
_Avoid_: Element, child, sub-component

**Slot**:
A part whose content the consumer supplies, such as an icon slot.
_Avoid_: Placeholder, hole

**Variant**:
One of a closed set of visual or structural options that a component offers, chosen up front, such as a primary button or a small button.
_Avoid_: Modifier, flavor, type, kind

**State**:
A condition a component is in at a given moment, usually because of interaction, such as disabled, pressed, expanded or invalid.
_Avoid_: Mode, status (status means something else here)

**Behavior**:
The interactive logic that some components need beyond markup and styles, such as focus handling or open and close.
_Avoid_: Script, plugin, controller

**Field**:
The component that groups a form control with its label, hint and error message.
_Avoid_: Form group, form row, input wrapper

**Shared helper**:
Behavior code that several components rely on and that is not a component itself, such as focus trapping or dismiss handling.
_Avoid_: Util, lib, common

**Requirement**:
Anything a component needs besides its own files for it to work after copying: tokens, shared helpers, icons or other components.
_Avoid_: Peer dependency, prerequisite

## Lifecycle

**Status**:
How ready a component is: draft, stable or deprecated.
_Avoid_: Maturity, stage

**Draft**:
A component that is published but has not yet met the definition of done.
_Avoid_: Beta, experimental, WIP

**Stable**:
A component that has met the definition of done.
_Avoid_: Released, final, production-ready

**Definition of done**:
The fixed checklist a component must pass to become stable.
_Avoid_: Acceptance criteria, quality gate

**Component version**:
A component's own version, separate from the project's version, so that consumers can tell whether their copy is out of date.
_Avoid_: Release, revision

## Theming

**Token**:
A named design decision (a color, spacing step, radius, duration…) that components read instead of hardcoded values.
_Avoid_: Variable, design variable, constant

**Palette token**:
A token that holds a raw value with no meaning attached, such as a specific shade of blue.
_Avoid_: Primitive, base token, global token

**Semantic token**:
A token named for its role (surface, text, accent, danger) that points at a palette token.
_Avoid_: Alias token, theme token

**Component token**:
A token scoped to a single component, such as the button background, that points at a semantic token.
_Avoid_: Local token, component variable

**Theme**:
A set of semantic token values that gives every component a look, such as light, dark or a brand theme.
_Avoid_: Skin, color scheme, mode

## Delivery

**Copy-in**:
How dev-on-deck is delivered: consumers copy component source into their project and own it from then on.
_Avoid_: Install, import, vendoring

**Gallery**:
The site where consumers browse, preview and copy components.
_Avoid_: Docs site, playground, storybook, showcase

**Component metadata**:
The machine-readable description of a component (its purpose, variants, states, parts, requirements, accessibility rules and examples) that the gallery and AI agents read.
_Avoid_: Manifest, spec, config, schema
