import React from 'react';
import OnboardingTemplate from '../../components/Onboarding/OnboardingTemplate';

const Onboarding2 = ({ navigation }: any) => {
  return (
    <OnboardingTemplate
      imageSource={require('../../../assets/Starter1.png')}
      title={'Discover Places Near You'}
      subtitle={'Search by location and find the best spots\ntailored to your lifestyle.'}
      activeIndex={1}
      totalSteps={3}
      buttonText={'Continue'}
      onNext={() => navigation.navigate('Onboarding3')}
    />
  );
};

export default Onboarding2;
