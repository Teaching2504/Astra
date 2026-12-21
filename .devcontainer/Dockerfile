ARG RUBY_VERSION=4.0.10
FROM docker.io/library/ruby:${RUBY_VERSION}

RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y default-mysql-client default-libmysqlclient-dev libvips sudo && \
    rm -rf /var/lib/apt/lists /var/cache/apt/archives

RUN groupadd --gid 1000 vscode && \
    useradd --uid 1000 --gid 1000 -m -s /bin/bash vscode && \
    echo "vscode ALL=(root) NOPASSWD:ALL" > /etc/sudoers.d/vscode && \
    mkdir -p /usr/local/bundle && chown -R vscode:vscode /usr/local/bundle

USER vscode
