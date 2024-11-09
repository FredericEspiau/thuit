FROM node:22-slim AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# set our node environment, either development or production
# defaults to production, compose overrides this to development on build and run
ARG NODE_ENV=production
ENV NODE_ENV $NODE_ENV

# the official node image provides an unprivileged user as a security best practice
# but we have to manually enable it. We put it here so npm installs dependencies as the same
# user who runs the app.
# https://github.com/nodejs/docker-node/blob/master/docs/BestPractices.md#non-root-user
USER node

FROM base AS build

COPY . /usr/src/app
WORKDIR /usr/src/app

RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

RUN pnpm run -r build

RUN pnpm deploy --filter=back --prod /prod/back
RUN pnpm deploy --filter=front --prod /prod/front

FROM base AS back

COPY --from=build /prod/back /prod/back
WORKDIR /prod/back

# default to port 8080 for node, and 9229 and 9230 (tests) for debug
ARG PORT=8080
ENV PORT $PORT
EXPOSE $PORT 9229 9230

CMD [ "pnpm", "dev" ]

FROM base AS front

COPY --from=build /prod/front /prod/front
WORKDIR /prod/front

# default to port 4321 for node, and 9229 and 9230 (tests) for debug
ARG PORT=4321
ENV PORT $PORT
EXPOSE $PORT 9229 9230

CMD [ "pnpm", "dev" ]