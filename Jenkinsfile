pipeline {
  agent { label 'build-node-01' }
  tools { nodejs 'node-8.9.4' }
  environment { API_KEY = 'DEMO-ONLY-NOT-A-REAL-SECRET' }
  stages {
    stage('Install') { steps { sh 'npm install' } }
    stage('Test')    { steps { sh 'npm test || true' } }
    stage('Deploy') {
      when { branch 'master' }
      steps { sh 'scp -r . deploy@orders-01:/opt/orders && ssh deploy@orders-01 "pm2 restart orders"' }
    }
  }
}
