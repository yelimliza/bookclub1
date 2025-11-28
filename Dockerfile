FROM ubuntu:latest
LABEL authors="yelim"

ENTRYPOINT ["top", "-b"]