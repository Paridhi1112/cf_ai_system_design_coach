declare namespace Cloudflare {
	interface GlobalProps {
		mainModule: typeof import("./src");
		durableNamespaces: "Chat";
	}
	// env.d.ts
interface Env {
    AI: any;
    Chat: DurableObjectNamespace;
}
}
interface Env extends Cloudflare.Env {}
type StringifyValues<EnvType extends Record<string, unknown>> = {
	[Binding in keyof EnvType]: EnvType[Binding] extends string ? EnvType[Binding] : string;
};
declare namespace NodeJS {
	interface ProcessEnv extends StringifyValues<Pick<Cloudflare.Env, "OPENAI_API_KEY">> {}
}
