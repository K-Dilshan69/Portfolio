export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: "Networking" | "Security Utility" | "System Automation";
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  techStack: string[];
  architectureFlow: string[];
  keyFeatures: string[];
  securityAndEdgeCases: string[];
  challengesAndFixes: string[];
  futureImprovements: string[];
  githubUrl: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ip-class-finder",
    title: "IP Class Finder",
    tagline:
      "Java CLI utility for validating IPv4 addresses and classifying them into A–E or reserved ranges.",
    category: "Networking",
    image: "/projects/ip-class-finder-architecture.png",
    imageAlt:
      "IP Class Finder architecture and IPv4 first-octet classification flow diagram",
    problem:
      "Networking students and junior administrators frequently need to verify whether an IPv4 address is syntactically valid and determine its classful network category (A, B, C, D, E, or special/reserved) without relying on external lookup tools.",
    solution:
      "A lightweight, zero-dependency Java command-line application that reads an IPv4 string from standard input, validates its 4-octet dot-delimited structure and 0–255 numeric bounds, and maps the leading octet to its corresponding IPv4 class.",
    techStack: [
      "Java (Standard Edition)",
      "java.util.Scanner",
      "Regex String Splitting",
      "NumberFormatException Handling",
    ],
    architectureFlow: [
      "Initialize Scanner(System.in) and prompt the user with 'Enter IP Address: '.",
      "Read the full input line and split on literal dots using ip.split(\"\\\\.\").",
      "Verify that exactly 4 segments exist; otherwise print 'Invalid IP Address!' and exit.",
      "Parse the first octet and iterate across all 4 segments, parsing each as an integer and checking 0 <= octet <= 255.",
      "Classify the first octet: 1–126 (Class A), 128–191 (Class B), 192–223 (Class C), 224–239 (Class D), 240–255 (Class E), or 0 / 127 (Special / Reserved IP).",
      "Catch NumberFormatException for non-numeric octets and print 'Invalid IP Address!'; close Scanner on normal completion.",
    ],
    keyFeatures: [
      "4-octet IPv4 format validation",
      "Per-octet 0–255 integer range enforcement",
      "Full classful IPv4 classification (Classes A, B, C, D, E)",
      "Explicit handling of 0.x.x.x and 127.x.x.x as Special / Reserved IP",
      "Graceful handling of non-numeric input via NumberFormatException",
    ],
    securityAndEdgeCases: [
      "Input validation rejects fewer or more than 4 octets and out-of-range integers (< 0 or > 255).",
      "NumberFormatException catch block prevents crashes on alphabetic or empty octet values.",
      "Edge case: String.split(\"\\\\.\") without a -1 limit drops trailing empty segments, so a trailing dot still yields length 4.",
      "Edge case: Integer.parseInt accepts leading '+' signs or whitespace if not trimmed; early return paths bypass input.close().",
    ],
    challengesAndFixes: [
      "Escaping the dot delimiter in Java's regex-based String.split(\"\\\\.\") so it splits on literal periods rather than matching any character.",
      "Separating 0 and 127 from Class A (1–126) so loopback and unspecified addresses fall into 'Special / Reserved IP' instead of misclassifying 127.0.0.1 as Class A.",
    ],
    futureImprovements: [
      "Use ip.split(\"\\\\.\", -1) and strict digit-only regex matching to reject trailing dots and signed integers.",
      "Add CIDR / subnet mask calculation, private vs. public range detection (RFC 1918), and a continuous loop or CLI argument mode.",
      "Add JUnit tests and support IPv6 address identification.",
    ],
    githubUrl: "https://github.com/K-Dilshan69/IP-Class-Finder",
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    tagline:
      "Interactive Python CLI tool for generating custom-length alphanumeric and symbol passwords.",
    category: "Security Utility",
    image: "/projects/password-generator-cli.png",
    imageAlt:
      "Password Generator CLI execution screenshot showing a 16-character generated password",
    problem:
      "Users often reuse weak or predictable passwords when they lack a quick, offline command-line utility to generate randomized character strings of a chosen length.",
    solution:
      "A single-file Python 3 CLI application with a menu-driven interface that accepts a target password length and constructs a randomized password from lowercase, uppercase, numeric, and symbol character sets.",
    techStack: ["Python 3", "Python Standard Library (random)"],
    architectureFlow: [
      "main() renders a 45-character '=' banner and presents two menu options: [1] Generate Password and [2] Exit.",
      "Reads menu selection via input('Select Option: ').",
      "When option '1' is selected, prompts for an integer length via int(input('Enter Password Length: ')).",
      "Calls generate_password(length), which iterates length times and appends random.choice(characters) from a 70-character pool (a-z, A-Z, 1-9, &@#!$%()).",
      "Prints the resulting password framed by 45-character '-' dividers, then pauses at module end with input().",
    ],
    keyFeatures: [
      "Simple interactive CLI menu with banner formatting",
      "User-configurable password length",
      "70-character pool combining lowercase, uppercase, digits (1–9), and special characters (&@#!$%())",
      "Zero external dependencies—runs on standard Python 3",
    ],
    securityAndEdgeCases: [
      "CSPRNG check: Uses random.choice() (Mersenne Twister PRNG, non-cryptographic) rather than Python's secrets.choice(); should be upgraded to secrets for high-security credentials.",
      "Character pool quirk: Digit '0' is omitted from the character string ('123456789'), and short lengths do not enforce one character per category.",
      "Input validation: Non-integer length input raises an unhandled ValueError; length <= 0 returns an empty string without warning.",
      "Documentation mismatch: README.md references 'python password_generator.py', while the repository file is named 'PASSWORD GENERATOR.py'.",
    ],
    challengesAndFixes: [
      "Keeping the console window open when launched directly on Windows by adding a trailing input() call at the end of the script.",
      "Structuring generation logic in a dedicated generate_password(length) function separated from the CLI menu in main().",
    ],
    futureImprovements: [
      "Replace random.choice() with secrets.choice() for cryptographically secure randomness.",
      "Add try/except ValueError handling, minimum length enforcement, and guaranteed inclusion of all character classes.",
      "Include '0' in the digit set and add optional clipboard copy or CLI flags via argparse.",
    ],
    githubUrl: "https://github.com/K-Dilshan69/Password-Generator",
  },
  {
    slug: "auto-power-manager",
    title: "Auto Power Manager",
    tagline:
      "Windows CLI utility and PyInstaller executable for scheduling delayed PC shutdown, restart, and hibernation.",
    category: "System Automation",
    image: "/projects/auto-power-manager-cli.png",
    imageAlt:
      "Auto Power Manager CLI execution screenshot showing power menu and duration validation",
    problem:
      "Scheduling a delayed Windows shutdown, restart, or hibernation via raw shutdown.exe commands requires memorizing flags and manually converting hours and minutes into seconds.",
    solution:
      "A Python 3 CLI tool—also packaged as a standalone Windows .exe via PyInstaller—that parses human-readable durations (e.g., '2h 30min') using regular expressions, waits for the computed interval, and invokes Windows shutdown commands.",
    techStack: [
      "Python 3",
      "Standard Library (os, time, re)",
      "Windows shutdown.exe",
      "PyInstaller (.exe)",
    ],
    architectureFlow: [
      "Start() prints the Auto Power Manager menu (1: Turn off, 2: Restart, 3: Hibernate, 4: Cancel schedule) and reads user selection.",
      "The selected handler (shutdown_pc, restart_pc, or Hibernate_pc) prompts for a duration string such as '2h 30min' and normalizes it to lowercase.",
      "Regex patterns (r'(\\d+)\\s*h' and r'(\\d+)\\s*min') extract optional hour and minute integers.",
      "Computes total_seconds = (hours * 3600) + (minutes * 60); if total_seconds <= 0, prints 'Invalid time!' and returns.",
      "Sleeps for total_seconds via time.sleep(total_seconds) and executes os.system('shutdown /s /t 0'), os.system('shutdown /r /t 0'), or os.system('shutdown /h').",
    ],
    keyFeatures: [
      "Supports Shutdown (/s /t 0), Restart (/r /t 0), and Hibernate (/h) power actions",
      "Flexible human-readable time parsing ('2h 30min', '45min', '1h') via regex",
      "Rejects zero or unparseable durations with 'Invalid time!'",
      "Pre-built standalone Windows executable (dist/Auto Power Manager.exe) via PyInstaller",
    ],
    securityAndEdgeCases: [
      "OS & permission dependency: Relies on Windows-specific shutdown.exe flags; hibernation (/h) fails if hibernation is disabled in Windows power settings.",
      "Blocking timer limitation: Uses Python's blocking time.sleep(total_seconds) followed by '/t 0' rather than passing '/t <seconds>' to shutdown.exe, so option '4 Cancel schedule' only exits at the initial menu.",
      "UI copy bug: restart_pc() and Hibernate_pc() both print 'PC will shut down in ...' instead of 'restart' or 'hibernate'.",
      "Code duplication: Time-parsing and validation logic is duplicated across all three power action functions, and unrecognized menu options exit silently.",
    ],
    challengesAndFixes: [
      "Parsing partial or spaced time inputs (e.g., '2h 30min' vs '30min') cleanly using independent regex searches for hours and minutes.",
      "Bundling the Python script into a single-file Windows executable using PyInstaller (--onefile) with UPX compression configured in Auto Power Manager.spec.",
    ],
    futureImprovements: [
      "Consolidate the duplicated time-parsing logic into a single helper function and fix the status messages in restart_pc() and Hibernate_pc().",
      "Use 'shutdown /s /t <seconds>' (and 'shutdown /a' for option 4) so scheduled actions run natively in Windows and can actually be canceled.",
      "Add a menu loop for invalid choices and cross-platform support (systemctl / pmset) if targeting Linux or macOS.",
    ],
    githubUrl: "https://github.com/K-Dilshan69/Auto-Power-Manager",
  },
];
