# Local preview only. GitHub Pages builds the live site itself.
FROM ruby:3.3
WORKDIR /gems
COPY Gemfile* ./
RUN bundle install
ENV HOME=/tmp
WORKDIR /site
