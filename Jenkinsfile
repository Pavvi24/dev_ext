pipeline {
    agent any

    environment {
        IMAGE = "pavvi25/imageu:latest"
        CONTAINER = "myapp"
    }

    stages {

        stage('Pull Image') {
            steps {
                sh 'docker pull $IMAGE'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop $CONTAINER || true'
                sh 'docker rm $CONTAINER || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3000:3000 --name $CONTAINER $IMAGE'
            }
        }
    }

    post {
        success {
            echo '✅ Deployment Successful!'
        }
        failure {
            echo '❌ Deployment Failed!'
        }
    }
}
