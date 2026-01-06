# Random Number Generator CLI

A simple and easy-to-use command-line tool that generates random numbers within a specified range.

## Features

- Generate random numbers with customizable minimum and maximum values
- Default range of 0-100
- Simple command-line interface
- Built with Node.js

## Installation

### Global Installation

To install the CLI tool globally on your system:

```bash
npm install -g testing-coding-agent-cloud
```

### Local Installation

To install locally in your project:

```bash
npm install testing-coding-agent-cloud
```

### From Source

Clone this repository and install:

```bash
git clone https://github.com/zpiarova-cen59053/testing-coding-agent-cloud.git
cd testing-coding-agent-cloud
npm install
npm link
```

## Usage

### Basic Usage

Generate a random number between 0 and 100 (default):

```bash
random-number
```

Example output:
```
42
```

### Custom Range

Specify a custom range with `--min` and `--max` options:

```bash
random-number --min 1 --max 10
```

Example output:
```
7
```

### Negative Numbers

You can use negative numbers:

```bash
random-number --min -50 --max 50
```

Example output:
```
-23
```

### Large Ranges

The tool works with large ranges:

```bash
random-number --min 1 --max 1000000
```

Example output:
```
567823
```

## Options

- `--min <number>`: Set the minimum value (default: 0)
- `--max <number>`: Set the maximum value (default: 100)
- `-h, --help`: Display help message

## Examples

```bash
# Generate a number between 0 and 100
random-number

# Generate a number between 1 and 6 (simulate a dice roll)
random-number --min 1 --max 6

# Generate a number between -100 and 100
random-number --min -100 --max 100

# Generate a large random number
random-number --min 1000 --max 9999

# Display help
random-number --help
```

## Development

### Running Tests

```bash
npm test
```

### Project Structure

```
.
├── bin/
│   └── random-number.js   # Main CLI script
├── test/
│   └── random-number.test.js  # Test file
├── package.json
└── README.md
```

## Testing

The project includes comprehensive tests using Jest. Tests cover:

- Default range generation (0-100)
- Custom range generation
- Edge cases (min equals max)
- Negative numbers
- Large ranges
- Randomness verification

To run tests:

```bash
npm test
```

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
