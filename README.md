# Medlaunch Challenge

## Installation
1. Clone the repository:
    ```bash
    git clone https://github.com/shruti072003/medlaunch-challenge.git

    cd medlaunch-challenge
    ```
2. Install dependencies: 
    ```bash
    npm install
    ```
3. Run app:
    ```bash
    npm run dev
    ```

## Tech Stack
The tech stack used in the project consists of 
- React.js
- CSS

## Development Approach
Before implementation, I performed a comprehensive audit of the Figma design to identify recurring UI patterns and structural requirements. My goal was to approach the development in a modularized architecture.

I prioritized the following areas for modularization based on their complexity and frequency of use:

- Custom Date Selection Engine: Engineered a "Hidden Native Picker" component that leverages the browser's high-performance native calendar while maintaining 100% design fidelity with the custom Figma UI.

- Actionable Tag System: Created a reusable "Pill" component used for both interactive multi-selection (Step 5) and read-only data summaries (Step 6).

- Data Summary Accordions: Developed an Accordion wrapper ensuring that there is a visual consistency across all data categories.

I implemented a centralized React Context API (FormProvider) to act as the Single Source of Truth for the 6-step form. This approach was selected to ensure:
- Persistent Hydration: Users can navigate freely between "Previous" and "Continue" steps without losing state or re-entering data.

- Performance Optimization: Strategic state updates ensure that only the current step re-renders when data is entered, maintaining a smooth user experience.

## Assumptions
Assumed that "Support Chat" button should be a sticky floating button on the form page.

## Known Issues or Limitations
Basic required-field validation is implemented, but advanced Regex for email/phone has not been implemented.
