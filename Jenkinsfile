pipeline {
  agent any

  environment {
    IMAGE = 'maryamshahid09/react-frontend'
  }

  triggers {
    pollSCM('* * * * *')
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test'
      }
      post {
        always {
          junit allowEmptyResults: true, testResults: 'test-results/junit.xml'
        }
      }
    }

    stage('Lint') {
      steps {
        sh 'npm run lint'
      }
    }

    stage('Build Image') {
      steps {
        sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
      }
    }

    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                          usernameVariable: 'DH_USER',
                                          passwordVariable: 'DH_PASS')]) {
          sh '''
            echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin
            docker push $IMAGE:$BUILD_NUMBER
            docker push $IMAGE:latest
            docker logout
          '''
        }
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          docker rm -f react-app || true
          docker run -d --name react-app -p 8090:80 $IMAGE:latest
        '''
      }
    }
  }

  post {
    success {
      echo 'Pipeline succeeded. App is live on port 8090.'
    }
    failure {
      echo 'Pipeline failed. Check the stage that turned red.'
    }
  }
}
