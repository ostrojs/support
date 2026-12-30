/**
 * Class ServiceProvider.
 */
class ServiceProvider {
    public $app: any;
    public static $publishes: Record<string, Record<string, string>> = {};
    public static $publishGroups: Record<string, Record<string, string>> = {};

    /**
     * Create a new instance.
     * @param $app - Application container instance.
     */
    constructor($app: any) {
        this.$app = $app;
    }

    /**
     * Register paths to be published by the `package:publish` Assistant command.
     *
     * @param paths - Map of source file/dir path -> destination path in the app
     * @param groups - Optional publish tag(s) (e.g. 'permission-config', 'permission-migrations')
     */
    public publishes(paths: Record<string, string>, groups?: string | string[]): void {
        const providerName = this.constructor?.name || 'ServiceProvider';
        if (!ServiceProvider.$publishes[providerName]) {
            ServiceProvider.$publishes[providerName] = {};
        }
        Object.assign(ServiceProvider.$publishes[providerName], paths);

        if (groups) {
            const list = Array.isArray(groups) ? groups : [groups];
            for (const group of list) {
                if (!ServiceProvider.$publishGroups[group]) {
                    ServiceProvider.$publishGroups[group] = {};
                }
                Object.assign(ServiceProvider.$publishGroups[group], paths);
            }
        }
    }

    /**
     * Get the paths to publish for a given provider and/or tag group.
     */
    public static pathsToPublish(provider?: string, group?: string): Record<string, string> {
        const findProviderPaths = (name: string): Record<string, string> => {
            if (ServiceProvider.$publishes[name]) {
                return { ...ServiceProvider.$publishes[name] };
            }
            const normalized = name.toLowerCase();
            const matched: Record<string, string> = {};
            for (const [key, paths] of Object.entries(ServiceProvider.$publishes)) {
                if (key.toLowerCase() === normalized || normalized.endsWith(key.toLowerCase())) {
                    Object.assign(matched, paths);
                }
            }
            return matched;
        };

        if (provider && group) {
            const provPaths = findProviderPaths(provider);
            const groupPaths = ServiceProvider.$publishGroups[group] || {};
            const intersection: Record<string, string> = {};
            for (const [src, dest] of Object.entries(provPaths)) {
                if (Object.prototype.hasOwnProperty.call(groupPaths, src)) {
                    intersection[src] = dest;
                }
            }
            return intersection;
        }

        if (group) {
            return { ...(ServiceProvider.$publishGroups[group] || {}) };
        }

        if (provider) {
            return findProviderPaths(provider);
        }

        const all: Record<string, string> = {};
        for (const paths of Object.values(ServiceProvider.$publishes)) {
            Object.assign(all, paths);
        }
        return all;
    }

    public static publishableProviders(): string[] {
        return Object.keys(ServiceProvider.$publishes);
    }

    public static publishableGroups(): string[] {
        return Object.keys(ServiceProvider.$publishGroups);
    }

    /**
     * Boot the service provider.
     */
    public boot(): void {
    }

    /**
     * Register services with the container.
     */
    public register(): void {
    }

    /**
     * Call booting callbacks.
     */
    public callBootingCallbacks(): void {
    }

    /**
     * Call booted callbacks.
     */
    public callBootedCallbacks(): void {
    }

    /**
     * Register console commands.
     * @param $commands - Command class or list of command classes.
     */
    public commands($commands: any): void {
        const commandList = Array.isArray($commands) ? $commands : Array.from(arguments);
        if (commandList.length) {
            const assistantModule = require('@ostro/console/application');
            const Assistant = assistantModule?.default || assistantModule;
            Assistant.addBootstraper(function ($artisan: any) {
                $artisan.resolveCommands(commandList);
            });
        }
    }

    /**
     * Get provided services.
     * @returns Array of provided service identifiers.
     */
    public provides(): string[] {
        return [];
    }

    /**
     * Determine if provider is deferred.
     * @returns True if deferred, false otherwise.
     */
    public isDeferred(): boolean {
        return false;
    }
}

export default ServiceProvider;