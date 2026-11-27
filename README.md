# DevOps project: room booking API (group 20)

## 🎯 Objective

Develop a REST API in Node.js + Express + TypeScript to manage room bookings, with data stored in memory only (arrays), and set up a continuous integration (CI) pipeline on Azure DevOps.

## 🔗 Useful links

- 📁 Azure DevOps repository: <https://dev.azure.com/alexandrecantinaux/devops-project-g20/_git/devops-project-g20>
- 📋 Azure Boards: <https://dev.azure.com/alexandrecantinaux/devops-project-g20/_boards>
- ⚙️ Pipelines: <https://dev.azure.com/alexandrecantinaux/devops-project-g20/_build>

## 🚧 Progress

| Feature                 | Status | Comment                                                  |
| ----------------------- | ------ | -------------------------------------------------------- |
| Rooms API               | Done   |                                                          |
| Users API               | Done   |                                                          |
| Bookings API            | Done   |                                                          |
| CSV export API          | Done   |                                                          |
| DTOs and mappers        | Done   | For Rooms, Users, Bookings and CSV export                |
| Unit tests              | Done   | Jest, for the utils and the mappers                      |
| Integration tests       | Done   | Supertest, for the endpoints                             |
| Code coverage (min 70%) | Done   | Current coverage: 100%                                   |
| Prettier and ESLint     | Done   | Configuration done                                       |
| CI pipeline             | Done   | Triggered automatically on every update of `main`        |
| Branch policies         | Done   | 1 reviewer, linked work items required, basic merge only |
| README documentation    | Done   |                                                          |

## 📄 Getting started

1. Clone the repository:

   ```bash
   git clone https://dev.azure.com/alexandrecantinaux/devops-project-g20/_git/devops-project-g20
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the API in development mode (port 3000):

   ```bash
   npm run dev
   ```

4. Check formatting and linting:

   ```bash
   npm run format:check
   npm run lint
   ```

5. Run the tests with code coverage:

   ```bash
   npm run test:coverage
   ```

6. Build and start the compiled API:

   ```bash
   npm run build
   npm start
   ```

7. Test the endpoints manually with the requests of the `http` folder (VS Code extension REST Client).

## ⚙️ CI pipeline

- The Azure DevOps pipeline runs on every update of the `main` branch (after each pull request merge). It:
  - installs the dependencies and builds the project,
  - checks the formatting with Prettier (`npm run format:check`),
  - runs ESLint (`npm run lint`),
  - runs the Jest and Supertest tests with code coverage (`npm run test:coverage`),
  - publishes the test results (`junit.xml`) in Azure DevOps.
- The pipeline fails if any of these steps fails or if code coverage is below 70%.
- Each team member runs their own agent in the `Default` pool: `agent-alexandre`, `agent-clement`, `agent-thibaut`, `agent-lucas`.

## 🌿 Git workflow

- One feature branch per work item, named `feature/<id>-<description>` (for example `feature/12-add-room-search-filters`). And for bug : `bugfix/<id>-<description>`
- Commit messages follow the format `<type>: <description> #<id>` (for example `feat: add room search filters #12`).
- Pull requests are merged with Basic merge (no fast-forward), never squashed. The branches are kept after the merge.
- Branch policies on `main`: at least one reviewer from another team member, linked work items required, basic merge only.
- Code conventions shared by the team: DTOs in the model files, mappers in `src/mappers` (static classes), controllers only return DTOs, and the body of a PUT request contains the id, which must match the URL.

## 👥 Team roles

| Name                | Role                                                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alexandre Cantinaux | Project setup (skeleton, Prettier, ESLint, Jest) + CI pipeline + Rooms API (CRUD, validation, search, DTOs and mapper) + tests and HTTP requests + code reviews |
| Clément Lorette     | Users API (CRUD, user booking history, DTOs and mapper) + tests and HTTP requests + code reviews                                                                |
| Thibaut de Radiguès | Bookings API (booking model and validation, CRUD endpoints, booking update to extend or move a slot, DTOs and mapper) + tests and HTTP requests + code reviews  |
| Lucas Taelman       | CSV export API (CSV conversion utility, export endpoints for rooms, users and bookings using DTOs and mapper) + tests + code reviews                            |

## Conclusion

The first commit was created by Azure DevOps when the repository was initialized. It does not follow our commit message format, but we could not change it.

DTOs and mappers were added during the project. Going back to the code of each API to change its structure was a bit difficult, but thanks to the tests and the pipeline, we could refactor step by step and check that nothing was broken.

The project setup could not be done by every member at the same time, so one person managed it. He then explained and showed it to the rest of the team to make sure everything was clear and working.

In the end, it was a really good experience of a real project: we could use the theory we learned in this class and put it into practice in a real situation.
