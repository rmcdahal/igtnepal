# Nepal LPG cylinders dataset

An open list of 20 LPG cylinder brands sold in Nepal, with the valve type each one uses and whether the IGT A126i-M003 gas regulator fits it.

Maintained by [IGT Nepal](https://igtnepal.com). The same list, with photos and fitting notes, is on the [cylinder compatibility page](https://igtnepal.com/cylinder-compatibility).

## What is in the data

One record per brand, in [`docs/cylinders.json`](docs/cylinders.json):

| Field | Meaning |
| :--- | :--- |
| `slug` | Short id, for example `nepal-gas` |
| `name`, `nepali_name` | Brand name in English and Nepali |
| `company` | Bottling company |
| `headquarters`, `distribution` | Where the company is based and where the brand is mainly sold |
| `valve_type` | Cylinder valve. All brands here use the 25.6 mm clip-on valve (NS 533) |
| `capacity` | Cylinder sizes |
| `color`, `test_pressure` | Cylinder colour and test pressure |
| `igt_compatible` | `true` if the IGT regulator fits the valve |
| `recommended_sku`, `recommended_model` | The IGT regulator that fits (`A126i-M003`) |
| `description` | One plain sentence about the brand |

## How sure is it

- Valve type and regulator fit are the reliable part: household LPG cylinders in Nepal share one valve standard (NS 533), and the IGT A126i-M003 is made for that valve.
- Company, head office, distribution area, colour and test pressure are general guidance. They have not been confirmed with each company. If you find a mistake, please [open an issue](https://github.com/rmcdahal/igtnepal/issues).

## Brands

| Brand | Nepali name | Mainly sold in | IGT regulator fits |
| :--- | :--- | :--- | :---: |
| Nepal Gas | नेपाल ग्यास | Kathmandu Valley, Pokhara & Bagmati Province | Yes |
| Sugam Gas | सुगम ग्यास | Kathmandu, Lalitpur, Bhaktapur & Central Nepal | Yes |
| Everest Gas | एभरेष्ट ग्यास (सगरमाथा) | Koshi Province, Kathmandu & Nationwide | Yes |
| Siddhartha Gas | सिद्धार्थ ग्यास | Lumbini Province, Butwal, Bhairahawa, Chitwan | Yes |
| Super Gas | सुपर ग्यास | Chitwan, Narayangarh, Hetauda & Central Terai | Yes |
| Baba Gas | बाबा ग्यास | Kathmandu Valley, Pokhara & Chitwan | Yes |
| Surya Gas | सूर्य ग्यास | Eastern Nepal, Jhapa, Morang & Kathmandu | Yes |
| Om Gas | ॐ ग्यास (ओम ग्यास) | Kathmandu, Nuwakot, Dhading | Yes |
| Koshi Gas | कोशी ग्यास | Biratnagar, Dharan, Itahari & Eastern Terai | Yes |
| Grihalaxmi Gas | गृहलक्ष्मी ग्यास | Pokhara Valley, Kaski, Tanahun, Syangja | Yes |
| Trishul Gas | त्रिशूल ग्यास | Gandaki Province & Pokhara | Yes |
| Manoj Gas | मनोज ग्यास | Madhesh Province & Central Nepal | Yes |
| Shree Gas | श्री ग्यास | Kathmandu Valley | Yes |
| Shreerang Gas | श्रीरंग ग्यास | Janakpur, Mahottari, Dhanusha & Madhesh | Yes |
| Bhanu Gas | भानु ग्यास | Tanahun, Gorkha, Lamjung & Pokhara | Yes |
| Chandi Gas | चण्डी ग्यास | Dhading, Kathmandu & Chitwan | Yes |
| Himal Gas | हिमाल ग्यास | Kathmandu Valley | Yes |
| Rapti Gas | राप्ती ग्यास | Dang, Banke, Bardiya & Lumbini | Yes |
| Royal Gas | रोयल ग्यास | Mid-Western Nepal & Terai | Yes |
| Gauri Gas | गौरी ग्यास | Sudurpashchim Province, Dhangadhi, Mahendranagar | Yes |

## Use it

Raw JSON:

```
https://raw.githubusercontent.com/rmcdahal/igtnepal/main/docs/cylinders.json
```

Node.js:

```
npm install nepal-lpg-cylinders
```

```js
const lpg = require('nepal-lpg-cylinders');

lpg.getAllCylinders();        // all 20 brands
lpg.findBySlug('nepal-gas');  // one brand, or null
lpg.search('Pokhara');        // brands sold in an area
```

## Licence and credit

MIT. If you use this data, please credit "IGT Nepal" with a link to https://igtnepal.com/cylinder-compatibility.
