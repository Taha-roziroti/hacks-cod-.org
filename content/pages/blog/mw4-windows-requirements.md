---
title: "MW4 Windows Configuration Requirements | Cod Hacks"
description: "Review the Windows 10 and 11 configuration listed for MW4, including HVCI, Core Isolation, TPM and Secure Boot."
slug: "/blog/mw4-windows-requirements/"
schema: "BlogPosting"
---

# MW4 Windows Configuration Requirements

The MW4 PC product lists Windows 10 and Windows 11 as supported operating systems. Its system configuration specifies HVCI, Core Isolation, TPM and Secure Boot enabled.

These requirements are part of the listed configuration for the product. Cloud DMA has additional requirements covering Hyper-V, CPU virtualization and system memory.

## Windows 10 and Windows 11

The MW4 product lists both Windows 10 and Windows 11.

The Cloud DMA product also specifies Windows 10 or Windows 11 64-bit. These operating systems are part of the documented PC environment for the product setup.

The supplied product information identifies the supported Windows versions without specifying additional Windows version numbers.

## HVCI Configuration

HVCI is listed as an enabled setting in the MW4 product requirements.

It appears alongside Core Isolation, TPM and Secure Boot in the Windows configuration list. These settings are grouped together in the product requirements.

## Core Isolation

Core Isolation is another setting listed as enabled.

It appears in the same configuration section as HVCI, TPM and Secure Boot. The supplier listing identifies its required state without providing a separate configuration walkthrough.

## TPM and Secure Boot

The MW4 product also lists TPM and Secure Boot as enabled settings.

Both are included in the documented Windows configuration. The Cloud DMA product separately specifies the hardware and virtualization requirements associated with its Hyper-V environment.

## Windows Configuration at a Glance

| Setting | Listed configuration |
|---|---|
| Operating system | Windows 10 |
| Operating system | Windows 11 |
| HVCI | Enabled |
| Core Isolation | Enabled |
| TPM | Enabled |
| Secure Boot | Enabled |

## Additional Cloud DMA Requirements

The Cloud DMA setup has further PC requirements. It uses a Hyper-V-based virtual environment on one Windows PC.

Its listing specifies Intel VT-x or AMD-V virtualization, the ability to enable the Hyper-V role, at least 8 GB of system memory and stable broadband connectivity. The recommended memory amount is 16 GB.

The product also identifies GREENWARD, Static Server and AWS as separate required components.

For the complete details, read the [MW4 Cloud DMA requirements guide](/blog/mw4-cloud-dma-requirements/).

[View the complete MW4 product](/mw4-hacks/)

---