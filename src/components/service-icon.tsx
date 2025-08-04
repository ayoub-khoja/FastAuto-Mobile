import React, { useState } from 'react';
import { View } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { SvgUri } from 'react-native-svg';

import type { ServiceIconProps } from '@/types/service';

export function ServiceIcon({ uri }: ServiceIconProps) {
  const [loading, setLoading] = useState(true);

  return (
    <View>
      {loading && (
        <SkeletonPlaceholder>
          <SkeletonPlaceholder.Item
            width={60}
            height={90}
            borderRadius={12}
            marginBottom={8}
          />
        </SkeletonPlaceholder>
      )}
      <SvgUri
        uri={uri}
        width={60}
        height={90}
        onLoad={() => setLoading(false)}
        style={loading ? { display: 'none' } : undefined}
      />
    </View>
  );
}
