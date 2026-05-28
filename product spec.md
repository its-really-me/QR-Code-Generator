# product spec - QR-generator

## Application Scope
- A lean application which creates a Telekom Style QR-Code from an URL provided through an input field.  

## Example Use Cases
- User enters an URL and sets some parameters to finally download the QR code as a file

## Application Requirements

### General
- follow the architecture in Architecture.jpeg
- follow the UI design in UI.jpeg
- create a README.md file which describes the application and its installation procedure
- create a LICENSE.md file with MIT license unless it conflicts with other libraries and tools used. warn me about that. 
- libraries and other open source code, i. e. github references must be collected and listed in open-source-licenses.md
- commit and push to git after creation

### languages
- application must be multi-language following i18n concept with English, German, Greek, Hungarian and Polish as options - setting by dropdown field
- translation affects all UI content incl. buttons and headers
- documentation and variable names must be english

### Screens

#### Style
- The colortheme of all screens should be related to Magenta #e9007a.
- design should be rounded with a kind of liquid design in light theme
- use the newest official (German) Deutsche Telekom Logo for the Web site and as logo included in the QR-code (https://www.telekom.com/resource/blob/1002346/0e1bdf9766d7e598b16a008e133d0427/dl-telekom-logo-02-data.jpg)
- Download button: Magenta style, rounded

#### Configuration options for the QR-Code
- the logo shown in the middle of the QR-code is fixed, the DT logo (see above) in Magenta (no color change)
- the URL to be translated, no default but show an example in the input field: https://www.telekom.de
- the Style of the coding elements. Defaults to Squares, further options: dots (exactly round filled circles, slightly attached), rounded, similar to squares but slightly rounded at the corners.
- Corner styles: Defaults to Square, further options: dots (exactly round), rounded (similar to squares but rounded corners).
- Colors: color for the squares/dots/digits and corners: defaults to black rgb(0,0,0), options: grey rgb(128, 128, 128), magenta #e9007a, blue rgb(0,168,227)







