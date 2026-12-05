#!/usr/bin/env python3
"""Merge the Echap stalkerware indicators (ioc.yaml) into the bundled lists.

Usage: update_stalkerware.py <ioc.yaml> <stalkerware.txt> <stalkerware_certs.txt>

Source: https://github.com/AssoEchap/stalkerware-indicators (CC-BY 4.0, Echap).
No third-party modules: ioc.yaml is parsed line by line (only the
"packages:" and "certificates:" lists are read). Existing lines and
comments are kept; only new unique values are appended.
"""
import re
import sys

PKG_RE = re.compile(r"^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$")
CERT_RE = re.compile(r"^[0-9A-Fa-f]{40}$")


def parse(path):
    pkgs, certs = [], []
    section = None
    with open(path, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.rstrip("\n")
            if line.startswith("- "):  # new indicator entry ("- name: X")
                section = None
                continue
            m = re.match(r"^\s{2}([a-z_]+):\s*(\S*)", line)
            if m:
                section = m.group(1) if not m.group(2) else None
                continue
            m = re.match(r"^\s*-\s+['\"]?([^'\"\s#]+)['\"]?\s*$", line)
            if not m:
                continue
            val = m.group(1)
            if section == "packages" and PKG_RE.match(val):
                pkgs.append(val)
            elif section == "certificates" and CERT_RE.match(val):
                certs.append(val.upper())
    return pkgs, certs


def merge(path, values, header):
    try:
        with open(path, encoding="utf-8") as fh:
            lines = fh.read().splitlines()
    except FileNotFoundError:
        lines = header[:]
    have = {l.strip().lower() for l in lines if l.strip() and not l.startswith("#")}
    added = []
    for v in values:
        if v.lower() not in have:
            have.add(v.lower())
            added.append(v)
    if added:
        lines.append("# --- adicionados automaticamente da lista Echap (CC-BY 4.0) ---")
        lines.extend(added)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    return len(added)


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        return 2
    pkgs, certs = parse(sys.argv[1])
    if len(pkgs) < 20:
        print("ioc.yaml parece incompleto (%d pacotes); mantendo lista embutida" % len(pkgs))
        return 1
    a = merge(sys.argv[2], pkgs, ["# stalkerware packages"])
    b = merge(sys.argv[3], certs, ["# stalkerware certificate SHA-1"])
    print("pacotes lidos: %d, novos: %d | certificados lidos: %d, novos: %d" % (len(pkgs), a, len(certs), b))
    return 0


if __name__ == "__main__":
    sys.exit(main())
