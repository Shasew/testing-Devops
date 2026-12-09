
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checkout completed'
            }
        }

        stage('Build') {
            steps {
                echo 'Starting build...'
                sh 'node --version'
                sh 'npm --version'
                sh 'npm init -y'
            }
        }

        stage('Test') {
            steps {
                echo 'Running test stage...'
                sh 'echo "Test successful!"'
            }
        }

        stage('Package') {
            steps {
                sh 'mkdir -p dist'
                sh 'echo "Hello from Jenkins CI/CD Lab" > dist/index.txt'
                sh 'zip -r application.zip dist/'
                archiveArtifacts artifacts: 'application.zip'
            }
        }
    }

    post {
        success {
            echo 'BUILD SUCCESSFUL!'
        }
        failure {
            echo 'BUILD FAILED!'
        }
    }
}
