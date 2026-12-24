# Installation

Parity is distributed as a Composer package and as a PHAR.

## Requirements

- PHP 8.4 or newer
- Composer
- A test runner capable of producing coverage when coverage rules are enabled

## Composer

```bash
composer global require testparity/parity
parity --version
```

Make sure Composer's global bin directory is on your `PATH`.

## PHAR

Each [GitHub release](https://github.com/testparity/cli/releases) includes `parity.phar` and its SHA-256 checksum. Download both, then verify the file before running it:

```bash
curl -fLO https://github.com/testparity/cli/releases/latest/download/parity.phar
curl -fLO https://github.com/testparity/cli/releases/latest/download/parity.phar.sha256
sha256sum --check parity.phar.sha256
php parity.phar --version
```
