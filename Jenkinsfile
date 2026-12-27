pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Install dependencies') {
            steps {
                sh '''
                    docker run --rm --user "$(id -u):$(id -g)" \
                      -e NPM_CONFIG_CACHE=/tmp/npm-cache \
                      -v "$PWD:/app" -w /app node:22-alpine npm ci
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker run --rm --user "$(id -u):$(id -g)" \
                      -e NPM_CONFIG_CACHE=/tmp/npm-cache \
                      -v "$PWD:/app" -w /app node:22-alpine npm test
                '''
            }
        }

        stage('Build image') {
            steps {
                sh 'docker build -t inventory-api:$BUILD_NUMBER .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    if docker container inspect inventory-api >/dev/null 2>&1; then
                        docker rm -f inventory-api
                    fi

                    docker run -d --name inventory-api \
                      --restart unless-stopped -p 3000:3000 \
                      inventory-api:$BUILD_NUMBER
                '''
            }
        }
    }
}