import React from 'react';
import OnboardingTemplate from '../../components/Onboarding/OnboardingTemplate';

const Onboarding3 = ({ navigation }: any) => {
  return (
    <OnboardingTemplate
      imageSource={require('../../../assets/Starter1.png')}
      title={'Save Your Favorites'}
      subtitle={'Keep a list of the homes you love and\npick up right where you left off.'}
      activeIndex={2}
      totalSteps={3}
      buttonText={'Get Started'}
      onNext={() => navigation.replace('Login')}
    />
  );
};

export default Onboarding3;
