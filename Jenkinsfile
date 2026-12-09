pipeline {
    agent any

    tools {
        nodejs 'NodeJS--22'
    }

    stages {
        stage('Build') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }
    }
}