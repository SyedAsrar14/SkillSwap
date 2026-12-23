package com.skillswap.config;

import java.net.URISyntaxException;
import java.nio.file.Path;

import com.skillswap.SkillswapApplication;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.assertj.core.api.Assertions.assertThat;

class DatabaseSafetyConfigurationTest {

    @ParameterizedTest
    @ValueSource(strings = {"", "dev", "test", "prod", "dev,test", "dev,prod", "prod,test", "dev,prod,test"})
    void databaseDefaultsPreventAutomaticSchemaChanges(String profiles) {
        var env = ConfigurationFixture.load(profiles);
        assertThat(env.getProperty("spring.flyway.enabled")).isEqualTo("false");
        assertThat(env.getProperty("spring.flyway.clean-disabled")).isEqualTo("true");
        assertThat(env.getProperty("spring.sql.init.mode")).isEqualTo("never");
        assertThat(env.getProperty("spring.jpa.open-in-view")).isEqualTo("false");
        assertThat(env.getProperty("spring.jpa.hibernate.ddl-auto"))
                .isEqualTo(profiles.equals("prod") ? "validate" : "none");
    }

    @Test
    void testProfileIsAbsentFromMainResourcesAndCompiledOutput() throws URISyntaxException {
        var mainOutput = Path.of(SkillswapApplication.class.getProtectionDomain()
                .getCodeSource().getLocation().toURI());
        assertThat(mainOutput.resolve("application.yaml")).isRegularFile();
        assertThat(mainOutput.resolve("application-test.yaml")).doesNotExist();
        assertThat(Path.of("src/main/resources/application-test.yaml")).doesNotExist();
        assertThat(Path.of("src/test/resources/application-test.yaml")).isRegularFile();
    }
}
