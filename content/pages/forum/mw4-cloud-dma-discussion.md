---
title: "MW4 Cloud DMA Requirements Discussion | Cod Hacks"
description: "A site-authored discussion covering MW4 Cloud DMA, Hyper-V, virtualization, memory and required setup components."
slug: "/forum/mw4-cloud-dma-discussion/"
schema: "WebPage"
---

# MW4 Cloud DMA Requirements Discussion

Cloud DMA is listed as required for full functionality on supported MW4 builds. Its setup uses a Hyper-V-based virtual environment running on a single Windows PC.

This discussion covers the requirements listed for that setup, including Windows compatibility, CPU virtualization, memory and the additional components named by the supplier.

## Windows Compatibility

The Cloud DMA product lists Windows 10 and Windows 11 64-bit.

The MW4 product also lists Windows 10 and Windows 11, with HVCI, Core Isolation, TPM and Secure Boot enabled.

These operating system and configuration details form part of the documented PC requirements.

## CPU Virtualization

The Cloud DMA setup specifies CPU virtualization through Intel VT-x or AMD-V.

This needs to be available and enabled in the computer's firmware for the Hyper-V environment.

The product identifies CPU virtualization as part of its setup requirements.

## Hyper-V Environment

Cloud DMA provisions a Hyper-V-based virtual environment on one gaming PC.

The listing specifies the ability to enable the Hyper-V role. It also lists Windows Pro, Enterprise and Education editions as recommended.

The installer notes provide the relevant Windows edition information during setup.

## Memory Requirements

The Cloud DMA product gives two memory figures:

- Minimum: 8 GB RAM.
- Recommended: 16 GB RAM.

Both figures are specified in the supplied product requirements.

## Internet Connectivity

Stable broadband internet is listed as a requirement for activation and ongoing service connectivity.

This is part of the Cloud DMA setup specification, alongside its Windows and virtualization requirements.

## Additional Components

The Cloud DMA listing names three additional required components:

- GREENWARD.
- Static Server.
- AWS.

These are separate from Cloud DMA itself. Static Server and AWS are two distinct components, while GREENWARD is listed separately.

## Cloud DMA Requirements Summary

| Requirement | Product specification |
|---|---|
| Windows | Windows 10 or 11, 64-bit |
| Virtualization | Intel VT-x or AMD-V |
| Hyper-V | Hyper-V role available |
| Minimum RAM | 8 GB |
| Recommended RAM | 16 GB |
| Internet | Stable broadband |
| Environment | Single-PC Hyper-V |
| Additional components | GREENWARD, Static Server and AWS |

## Cloud DMA and the Main MW4 Product

Cloud DMA is part of the wider MW4 setup described on the main product page. Its listing identifies it as required for full functionality on supported builds.

The [MW4 product page](/mw4-hacks/) contains the Cloud DMA section alongside the main aimbot, triggerbot, Player ESP, radar and Hajin DMZ features.

For a fuller explanation of the PC requirements, read the [MW4 Cloud DMA requirements guide](/blog/mw4-cloud-dma-requirements/).

---