gi# Hexa Encoder/Decoder

A simple javascript library to encode strings to hexadecimal and decode hexadecimal strings back to their original representation.

# Examples

## Encoding/decoding a String

To encode/decode the string "Hello World":

```javascript
import { encode, decode } from "hexa-encoder-decoder"
const encodedText = encode("Hello World") // encodedText = "48656c6c6f20576f726c64"
const plainText = decode(encodedText)
```
**Output:** `Hello World`

### Encoding/decoding a String with salt

To encode/decode the string "Hello World" using a salt text:

```javascript
import { encode, decode, getSaltedEncodeDecode } from "hexa-encoder-decoder"
const salt = "secret"
const encodedText = encode("Hello World", salt) // encodedText = "5e737a7a793641796472"
const decodedText = decode(encodedText, salt)

/*
 * Alternative
 */

const hexa = getSaltedEncodeDecode(salt)
const encodedText = hexa.encode("Hello World") // "5e737a7a793641796472"
const decodedText = hexa.decode(encodedText) 
```
**Output:** `Hello World`
