# Each component has its own version

Every component carries its own semantic version in its metadata, with its own changelog entries, managed by Changesets alongside the project version. This is needed because of ADR-0001: consumers own copied code and have no package update to tell them when something changed, so they compare the version they copied against the current one. A single project-wide version alone would not tell them which components changed.
