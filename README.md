# NASA Landsat Image API
A lightweight Express API for accessing imagery derived from Landsat data.

## Overview
This API provides simple endpoints to retrieve images mapped to alphabetic characters.

---
### Endpoints
#### `GET /image/:char`
Retrieves Landsat-derived imagery for a single alphabetic character.

* **Parameters:**
  * `char` *(string)* : A single English letter (`A-Z` or `a-z`).

* **Response:**
  Returns a JSON object containing the requested character, a corresponding image URL, and contextual metadata about the image location.

```json
{
  "char": "A",
  "imageUrl": "string",
  "description": {
    "locationTitle": {
      "text": "string",
      "href": "string"
    },
    "locationCoordinates": {
      "text": "string",
      "href": "string"
    }
  }
}
```

* **Details:**
  * `char`: The input character.
  * `imageUrl`: A direct link to the Landsat image representing the character.
  * `description.locationTitle`: A human-readable name of the location, with a reference link.
  * `description.locationCoordinates`: Geographic coordinates of the image, with a reference link.

---
#### `GET /images/:string`
Retrieves Landsat imagery for each character in a given string.

* **Parameters:**
  * `string` *(string)* : A sequence of English letters (`A-Z` or `a-z`).

* **Response:**
  Returns an array of objects, where each object follows the same structure as the `/image/:char` response.

```json
[
  {
    "char": "N",
    "imageUrl": "string",
    "description": {
      "locationTitle": {
        "text": "string",
        "href": "string"
      },
      "locationCoordinates": {
        "text": "string",
        "href": "string"
      }
    }
  },
  {...},
  {...},
  {...}
]
```

* **Details:**
  * Each array element corresponds to one character in the input string.
  * The order of results matches the order of characters in the request.
  * Any Invalid characters will cause an error response to be sent instead.

### Input constraints
- Only English alphabet characters are supported:
  - Lowercase: a-z
  - Uppercase: A-Z
- Requests containing invalid characters will result in errors responses.

---
## Getting Started
Requirements
- Node.js

- Install & Run:
```bash
npm install
node server.js
```

- Example usage:
```bash
curl http://localhost:3000/image/S
curl http://localhost:3000/images/MOON
```

---
## Legal & attribution
This project uses public-domain imagery from the NASA/USGS Landsat program.  
Data source: NASA/USGS Landsat.

**References:**
- https://science.nasa.gov/mission/landsat/data-overview
- https://science.nasa.gov/mission/landsat/open-data/
- https://www.usgs.gov/landsat-missions/imagery-everyone
- https://www.usgs.gov/faqs/are-landsat-data-cloud-still-considered-be-within-public-domain
