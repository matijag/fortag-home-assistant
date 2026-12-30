# Changelog

All notable changes to the Fortag Home Assistant integration will be documented
in this file.

## 1.2.0b7

- Group host observations and inspection results by TCP port in ascending order.
- Show queued, active and missing inspections for each open HTTP or HTTPS port.
- Highlight failed inspections and warnings for saved certificates reported by
  scanner `1.2.0-rc.12`.

## 1.2.0b6

- Highlight TLS warnings beside the affected port in host details.
- Show certificate details saved by scanner `1.2.0-rc.11` when an HTTPS
  inspection fails after the device presents its certificate.
- Display the scanner's verification warnings for certificate validity,
  IP address mismatches and untrusted issuers.

## 1.2.0b5

- Identify the TCP port and content handler directly on HTTP and TLS service
  observations in host details.
- Distinguish identical HTTP server headers collected from different endpoints,
  such as HTTP on port 80 and HTTPS on port 443.
- Use clearer labels for HTTP server headers and TLS certificate fields while
  removing redundant endpoint fields from the evidence line.

## 1.2.0b4

- Add an explicit Inspect action for bounded HTTP content on open TCP/80 and
  HTTPS content on open TCP/443.
- Add a disabled-by-default per-scanner option for automatic HTTP/HTTPS content
  collection after routine scans.
- Display queued and active TCP-content jobs and retain sanitized collected
  details across later port scans.
- Require scanner `1.2.0-rc.6` and its MQTT API v3 TCP-content capability.

## 1.2.0b3

- Add a disabled-by-default, per-scanner option for bounded UDP state scanning
  with visible UDP scan progress.
- Display UDP ports as `open`, `closed`, `filtered`, or `open or filtered`
  without implying that silence confirms an open service.
- Show conventional service-name guesses supplied by the backend, including
  confidence and ambiguity labels, while keeping observed service data distinct.
- Require scanner `1.2.0-rc.4` and its MQTT API v3 UDP-state capability.

## 1.2.0b2

- Publish bounded Home Assistant device-registry names, manufacturers, models,
  MAC addresses, and private IPv4 addresses to the adopted scanner.
- Correlate registry identities by exact MAC address first and unique current
  IPv4 address second, with provenance visible in host details.
- Refresh correlations when registry records or entity IP attributes change,
  and remove them when the scanner is forgotten.
- Require scanner `1.2.0-rc.2` and its MQTT API v3 registry-correlation
  capability.

## 1.1.1b7

- Keep scan progress visible while a scan is active and show that the displayed
  results are from the previous completed scan.
- Display persistent, sanitized failure or partial-result details reported by
  compatible scanner backends, with stable error codes for log correlation.
- Add a data-age indicator so stale results are immediately distinguishable
  from fresh scan data.

## 1.1.1b6

- Label detected ports explicitly as TCP ports, matching the current native
  scanner's capabilities.
- Disable the Details action when the backend supplied no extended analysis,
  instead of opening an empty details row.
- Stop displaying empty service-name parentheses for ports without service
  metadata.
- Update scan progress wording so it no longer claims OS or service analysis
  that the native scanner does not perform.

## 1.1.1b5

- Re-handle notification deep links whenever Home Assistant navigates while
  the Network Scanner panel is already open, so every notification click
  expands, highlights, and scrolls to the relevant host or port.
- Display the user-assigned host name in new-host and new-port notifications
  when available, while retaining MAC and IP address fallbacks.

## 1.1.1b3

- Load the panel from a release-specific module filename and register a
  release-specific web component, preventing an already-open Home Assistant
  browser session from continuing to use an older Fortag component after an
  upgrade and restart.
- Add subtle alternating background tones to host entries, including their
  expanded detail rows, while preserving notification-link highlighting.

## 1.1.1b2

- Updated the lockstep backend requirement to scanner `1.1.0-rc.2`.
- Added **Use auto-detect** to remove a persisted range override safely and
  display the newly detected private network.
- Added actionable range errors for malformed targets, IPv6, public addresses,
  CIDRs crossing private-network boundaries, and failed local detection.
- Fixed false range-change errors after the backend had already persisted a
  valid update.
- Display only ports reported with exact Nmap state `open`; closed and filtered
  observations remain backend history rather than appearing as open services.
- Treat a reopened port as a fresh security exposure requiring acknowledgement.

## 1.1.1b1

- Added lockstep MQTT API v2 support for scanner `1.1.0-rc.1`, using persistent
  scanner UUIDs and UUID-scoped topics. MQTT API v1 backends are not compatible
  with this beta.
- Added first-scanner adoption, renewable Home Assistant approval leases,
  collision rejection, stale-presence cleanup, and notifications for additional
  or changed scanner registrations.
- Added QoS 1 command correlation with accepted and terminal results.
- Added scanner name, range, details, and online/scanning/offline state to the
  panel header, including persistent scanner renaming.
- Added a confirmed **Forget current scanner** integration option for scanner
  replacement.
- Updated the frontend compatibility check to require scanner `1.1.0-rc.1`,
  MQTT API v2, and the matching `1.1.1b1` integration.

## 1.1.0

- Added UI setup through Devices & services, MQTT discovery, legacy YAML
  migration, and clean config-entry unloading.
- Added sorting by name, numeric IP address, first detection, and last detection
  in both directions.
- Added persistent current-host and all-known-host views.
- Added compatibility warnings for scanner versions, MQTT API versions, and
  missing backend capabilities.
- Fixed config-flow loading on Home Assistant releases without the
  `ConfigFlowResult` typing export and added lifecycle diagnostics.
- Added notification links that reveal, expand, highlight, and scroll to the
  affected host or port.
- Promoted scanner `1.0.17` as the stable compatible backend.

## 1.0.1b6

- Added links from new-host and new-port notifications to the matching Network
  Scanner entry.
- Added validated host and port deep links that reveal, expand, highlight, and
  scroll to the affected entry after scanner state loads.

## Scanner 1.0.17-rc.3 compatibility

- Updated the documented beta pairing to HACS integration `1.0.1b5` and scanner
  `1.0.17-rc.3`.
- Documented the scanner's pre-scan retained-state publication and additive
  MQTT `schema_version` field.

## 1.0.1b5

- Fixed config-flow loading on Home Assistant versions that do not export the
  newer `ConfigFlowResult` typing helper.
- Added integration lifecycle logging for config-flow startup, MQTT readiness,
  topic subscription, panel registration, unloading, and setup failures.

## 1.0.1b4

- Added UI setup through Home Assistant Devices & services, including MQTT
  discovery and single-entry enforcement.
- Added automatic import for existing `fortag_scanner:` YAML installations.
- Added clean MQTT subscription and sidebar-panel unloading.
- Added a visible, non-blocking warning for incompatible scanner versions, MQTT
  API versions, and missing backend capabilities.

## 1.0.1b3

- Added a persistent current-hosts/all-known-hosts filter, defaulting to current
  hosts.
- Persisted the selected host filter, sort field, and sort direction in the
  browser.

## 1.0.1b2

- Added ascending and descending host sorting by name, numeric IP address,
  first-detected time, and last-detected time.

## 1.0.1b1

- Added MQTT API version 1 compatibility checking.
- Displayed the scanner build and MQTT API versions in the panel.
- Published as an opt-in beta for coordinated scanner testing.

## 1.0.1

- Added the required empty YAML configuration schema.
- Corrected manifest ordering and public repository metadata for Home Assistant
  validation.
- Aligned the panel cachebuster with the integration version.

## 1.0.0

- Initial HACS distribution.
- MQTT-backed scanner state and progress display.
- Home Assistant notifications for new hosts and ports.
- Sidebar panel with scan, rename, acknowledge, and scan-range controls.
