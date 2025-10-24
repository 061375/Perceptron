# Perceptron
## A recreation of this https://www.youtube.com/watch?v=l-9ALe3U-Fg
## Jeremy Heminger <contact@jeremyheminger.com>

                        ᓚᘏᗢ


I wanted to build this in React and to build the assets using CSS where possible.

The switches and knobs will be stored in a SQLlite database.

I like to try to build these things on my own without any tutorials typically. 
I would rather try to reverse engineer it based on abstract explainations.
I did this with a K-nearest algorithm several years ago: [K-Nearest]
In this case I decided to build this: [ChatGPT is made from ...]


# References
- [ChatGPT is made from ...](https://www.youtube.com/watch?v=l-9ALe3U-Fg)
- [The Coding Train 10.x](https://www.youtube.com/watch?v=ntKn5TPHHAk)
- [WIKI - Multilayer perceptron](https://en.wikipedia.org/wiki/Multilayer_perceptron)
- [K-Nearest](https://wesmantooth.jeremyheminger.com/examples/knearest.php)


# Dependancies
- Vite React : Typescript
- Prisma : SQLite
- Bun

# Versions

## 📅 September 27, 2025
## ⬆️📅 October 24, 2025

* ## 1.0.0.6

* ## 1.0.0.5.5
*   🐱 added activation and gain to Perceptron.Get
* ## 1.0.0.5.4
*   🐞 fixed calculation in Perceptron.Node
* ## 1.0.0.5.3
*   🐱 added wrapAngle function to meter.tsx
* ## 1.0.0.5.2
*   🐱 Based on the new ... the knob +/- needed to be revered
* ## 1.0.0.5.1
*   🐱 Moved Perceptron.PopulateNodes() to App.tsx so the data would be populated as soon as app runs
* ## 1.0.0.4.1
*   🐞 The Store was not storing the initial values for all the settings
* ## 1.0.0.4.1
*   🐞 I forgot to hook up the bias bool on the knob and it was adding a new knob each time
* ## 1.0.0.3.2
*   🐱 hook toggle switches to lights
* ## 1.0.0.3.1
*   🐱 centralize communication between each component
* ## 1.0.0.2.2
*   🐱 better naming convention for GET and SET 
* ## 1.0.0.2.1
*   🐱 Tied the toggles to the database
* ## 1.0.0.1.1
*   🐱 Decided to build the whole contraction in CSS only as much as possible
* ## 1.0.0.0.2
*   🐱 Create the micrometer in HTML and CSS
* ## 1.0.0.0.1
*   🐱 Create the knobs in HTML and CSS to be used in a module
* ## 1.0.0.0
*   🐱 Setup the basic project including React and Prisma and the schema