set shell := ["powershell.exe", "-NoLogo", "-Command"]

vault := "Z:/obsidian"

# Open the vault in the app window
run:
    cargo run --release -- "{{vault}}"

# Open the 4-level educational sample vault
run-edu:
    cargo run --release -- sample-vault-edu

# Build the release binary (target/release/fastobsidian.exe)
build:
    cargo build --release

# Write a read-only static explorer.html for the vault
static:
    cargo run --release -- "{{vault}}" -o explorer.html

# Tests
test:
    cargo test

# Browser tests with the installed Edge (no browser download)
e2e:
    cargo build
    cd e2e; npm ci; $env:PW_CHANNEL = "msedge"; npx playwright test --project=chromium
