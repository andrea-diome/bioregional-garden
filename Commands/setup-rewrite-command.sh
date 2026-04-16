#!/bin/bash
# Setup script to add rewrite-org and create-org commands to your shell
# Run: source setup-rewrite-command.sh

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ZSHRC="$HOME/.zshrc"

echo "Setting up Diome organization commands..."

# Create .zshrc if it doesn't exist
if [ ! -f "$ZSHRC" ]; then
    echo "Creating $ZSHRC..."
    touch "$ZSHRC"
fi

# Check if already added
if grep -q "rewrite-org\|create-org" "$ZSHRC"; then
    echo "✓ Commands already configured in .zshrc"
else
    echo "" >> "$ZSHRC"
    echo "# Diome organization commands" >> "$ZSHRC"
    echo "alias rewrite-org='$SCRIPT_DIR/rewrite-org'" >> "$ZSHRC"
    echo "alias create-org='$SCRIPT_DIR/create-org'" >> "$ZSHRC"
    echo "✓ Added rewrite-org and create-org aliases to .zshrc"
    echo ""
    echo "Run: source ~/.zshrc"
    echo "Or open a new terminal window"
fi

