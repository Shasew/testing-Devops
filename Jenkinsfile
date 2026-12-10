
pipeline {
    agent any

    tools {
        nodejs 'NodeJS--22'
    }

    stages {
        stage('Check Environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Create Application') {
            steps {
                sh '''
                    mkdir -p app

                    cat > app/package.json <<'EOF'
{
  "name": "octopus-demo",
  "version": "1.0.0",
  "description": "Jenkins to Octopus deployment demo",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
EOF

                    cat > app/server.js <<'EOF'
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Octopus Deployment!');
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});
EOF
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('app') {
                    sh 'npm install'
                }
            }
        }

        stage('Build') {
            steps {
                sh '''
                    mkdir -p deployment
                    cp -r app deployment/
                '''
            }
        }

        stage('Package Artifact') {
            steps {
                sh '''
                    mkdir -p artifacts

                    cd deployment
                    zip -r ../artifacts/Octopus-Demo-1.0.0.zip app
                '''
            }
        }

        stage('Archive Artifact') {
            steps {
                archiveArtifacts(
                    artifacts: 'artifacts/*.zip',
                    fingerprint: true
                )
            }
        }
    }
}
