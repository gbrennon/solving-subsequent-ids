# Security Issues: Solving Sequential IDs

## Security Issue Summary

**Sequential IDs** in web applications create critical security vulnerabilities:
- **User Enumeration**: Attackers can discover all users by iterating through predictable ID values (1, 2, 3...)
- **Admin Identification**: If admin users exist at predictable positions (e.g., ID=1), attackers can quickly identify them
- **Brute-Force Attacks**: Attackers can try all possible IDs to access sensitive data
- **System Insights**: Sequential IDs reveal user count, growth patterns, and system creation time

## Problem Explanation

Traditional sequential integer IDs are dangerous because they're:
- **Predictable**: Attackers can easily guess valid IDs
- **Exposed**: Often appear in URLs, APIs, and logs
- **Informative**: Reveal sensitive information about system scale and activity

## Solution: UUIDv7 Implementation

This project completely eliminates sequential ID vulnerabilities by implementing **UUIDv7** (time-based UUIDs):

### Why UUIDv7?
- **Cryptographically Secure**: No predictable patterns for attackers
- **Time-Sorted**: Maintains chronological order for database efficiency
- **Collision-Resistant**: Guaranteed unique identifiers across the entire system
- **Secure**: Eliminates information leakage about user count and system growth

### Technical Implementation

**Before (Vulnerable):**
```typescript
// Sequential integer IDs
const user = new User(1, email, password); // Predictable ID
```

**After (Secure):**
```typescript
// UUIDv7 implementation
const userId = UserId.generate(); // Cryptographically secure UUIDv7
const user = new User(userId, email, password);
```

### Security Benefits

1. **No Enumeration Risk**: Attackers cannot iterate through IDs to discover users
2. **No Admin Identification**: Admin users aren't at predictable positions
3. **No Brute-Force Vulnerability**: All IDs equally hard to guess
4. **No System Insights**: No information leakage about user count or growth

## TypeScript Implementation

The project leverages TypeScript's strong typing to:
- **Enforce Validation**: Value Objects like `Email` and `Password` ensure data integrity
- **Prevent Primitive Obsession**: Critical data is never stored as raw strings
- **Maintain Security**: Type safety prevents accidental exposure of sensitive data

## Running the Application

1. Install dependencies: `yarn install`
2. Run validation tests: `ts-node run-validation.ts`
3. Run CLI: `yarn cli`

## Documentation

See the `docs/` directory for detailed documentation:
- `01_INITIALIZING_PROJECT.md`: Project setup instructions
- `02_SEQUENTIAL_IDS.md`: Detailed explanation of sequential ID security issues and UUIDv7 fix
